import subprocess
import json
import logging

def run_query(sql: str):
    """
    Runs a SQL query using the team-db CLI and returns the parsed JSON result.
    """
    try:
        # Wrap the SQL in double quotes for the CLI
        cmd = ["team-db", sql]
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        if not result.stdout.strip():
            return []
        return json.loads(result.stdout)
    except subprocess.CalledProcessError as e:
        logging.error(f"SQL Error: {e.stderr}")
        raise Exception(f"Database error: {e.stderr}")
    except json.JSONDecodeError as e:
        logging.error(f"JSON Decode Error: {result.stdout}")
        return []

def escape_string(s: str) -> str:
    if not isinstance(s, str):
        return s
    return s.replace("'", "''")

def get_user_by_email(email: str):
    email = escape_string(email)
    users = run_query(f"SELECT * FROM users WHERE email = '{email}'")
    return users[0] if users else None

def create_user(id: str, email: str, password_hash: str, name: str):
    id = escape_string(id)
    email = escape_string(email)
    password_hash = escape_string(password_hash)
    name = escape_string(name)
    run_query(f"INSERT INTO users (id, email, password_hash, name) VALUES ('{id}', '{email}', '{password_hash}', '{name}')")

def update_user_usage(user_id: str, used: int):
    user_id = escape_string(user_id)
    run_query(f"UPDATE users SET documents_used = {used} WHERE id = '{user_id}'")

def create_document(id: str, user_id: str, filename: str, status: str, extracted_data: str):
    id = escape_string(id)
    user_id = escape_string(user_id)
    filename = escape_string(filename)
    status = escape_string(status)
    # Already escaped in the next line if I use escape_string
    escaped_data = escape_string(extracted_data)
    run_query(f"INSERT INTO documents (id, user_id, filename, status, extracted_data) VALUES ('{id}', '{user_id}', '{filename}', '{status}', '{escaped_data}')")

def get_user_documents(user_id: str, limit: int = 10, offset: int = 0):
    user_id = escape_string(user_id)
    return run_query(f"SELECT * FROM documents WHERE user_id = '{user_id}' ORDER BY uploaded_at DESC LIMIT {limit} OFFSET {offset}")

def get_document(doc_id: str):
    doc_id = escape_string(doc_id)
    docs = run_query(f"SELECT * FROM documents WHERE id = '{doc_id}'")
    return docs[0] if docs else None
