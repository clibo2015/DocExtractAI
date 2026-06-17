from fastapi import APIRouter, UploadFile, File, HTTPException, Depends, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel, EmailStr
import shutil
import os
import uuid
import json
from datetime import datetime
from typing import List, Optional

from extraction.engine import ExtractionEngine
import database
import auth

router = APIRouter()
extraction_engine = ExtractionEngine()
UPLOAD_DIR = "uploads"

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/auth/login")

class UserSignup(BaseModel):
    email: EmailStr
    password: str
    name: str

class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    tier: str
    documents_used: int
    documents_limit: int

class Token(BaseModel):
    access_token: str
    token_type: str

async def get_current_user(token: str = Depends(oauth2_scheme)):
    payload = auth.decode_access_token(token)
    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    user_email = payload.get("sub")
    if user_email is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
    user = database.get_user_by_email(user_email)
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
    return user

@router.get("/")
async def root():
    return {"message": "DocExtract AI API is running"}

@router.post("/api/auth/signup", response_model=UserResponse)
async def signup(user_data: UserSignup):
    existing_user = database.get_user_by_email(user_data.email)
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user_id = str(uuid.uuid4())
    password_hash = auth.get_password_hash(user_data.password)
    database.create_user(user_id, user_data.email, password_hash, user_data.name)
    
    return database.get_user_by_email(user_data.email)

@router.post("/api/auth/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    user = database.get_user_by_email(form_data.username)
    if not user or not auth.verify_password(form_data.password, user['password_hash']):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    access_token = auth.create_access_token(data={"sub": user['email']})
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/api/auth/me", response_model=UserResponse)
async def read_users_me(current_user: dict = Depends(get_current_user)):
    return current_user

@router.post("/api/upload")
async def upload_document(
    file: UploadFile = File(...), 
    current_user: dict = Depends(get_current_user)
):
    # Check limit
    if current_user['documents_used'] >= current_user['documents_limit']:
        raise HTTPException(status_code=403, detail="Document limit reached for your tier")

    # Save file temporarily
    file_id = str(uuid.uuid4())
    extension = os.path.splitext(file.filename)[1]
    temp_path = os.path.join(UPLOAD_DIR, f"{file_id}{extension}")
    
    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    try:
        # Process document
        result = extraction_engine.process_document(temp_path)
        
        # Store in database
        database.create_document(
            id=file_id,
            user_id=current_user['id'],
            filename=file.filename,
            status="processed",
            extracted_data=json.dumps(result)
        )
        
        # Update usage
        database.update_user_usage(current_user['id'], current_user['documents_used'] + 1)
        
        result['id'] = file_id
        return result
    except Exception as e:
        database.create_document(
            id=file_id,
            user_id=current_user['id'],
            filename=file.filename,
            status="error",
            extracted_data=json.dumps({"error": str(e)})
        )
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/api/documents")
async def list_documents(
    current_user: dict = Depends(get_current_user),
    limit: int = 10,
    offset: int = 0
):
    docs = database.get_user_documents(current_user['id'], limit, offset)
    # Parse JSON extracted_data for each doc
    for doc in docs:
        if doc['extracted_data']:
            doc['extracted_data'] = json.loads(doc['extracted_data'])
    return docs

@router.get("/api/documents/{doc_id}")
async def get_document(doc_id: str, current_user: dict = Depends(get_current_user)):
    doc = database.get_document(doc_id)
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    if doc['user_id'] != current_user['id']:
        raise HTTPException(status_code=403, detail="Not authorized to view this document")
    
    if doc['extracted_data']:
        doc['extracted_data'] = json.loads(doc['extracted_data'])
    return doc

@router.get("/api/usage")
async def get_usage(current_user: dict = Depends(get_current_user)):
    return {
        "documents_used": current_user['documents_used'],
        "documents_limit": current_user['documents_limit'],
        "tier": current_user['tier']
    }
