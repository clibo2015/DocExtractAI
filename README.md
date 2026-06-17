# DocExtract AI

DocExtract AI is an intelligent document extraction platform that automatically extracts structured data from financial documents like invoices, purchase orders, and receipts without requiring per-template training.

## Features

- **Layout-Agnostic Extraction**: Uses advanced OCR and layout analysis to understand document structure regardless of the vendor or format.
- **FastAPI Backend**: High-performance API for document processing and management.
- **React Frontend**: Modern, responsive dashboard for users to upload and review documents.
- **Secure Authentication**: JWT-based auth with support for different subscription tiers.

## Project Structure

- `backend/`: Python FastAPI application and extraction engine.
- `frontend/`: React + Vite + Tailwind CSS web application.

## Backend Setup

1. Navigate to the `backend` directory.
2. Create a virtual environment: `python -m venv venv`.
3. Activate the environment: `source venv/bin/activate`.
4. Install dependencies: `pip install -r requirements.txt`.
5. Create a `.env` file based on `.env.example`.
6. Run the server: `python main.py`.

The backend runs on port 3000 by default.

## API Documentation

- `POST /api/auth/signup`: Create a new account.
- `POST /api/auth/login`: Log in and receive a JWT.
- `GET /api/auth/me`: Get current user profile.
- `POST /api/upload`: Upload a document for extraction.
- `GET /api/documents`: List user documents.
- `GET /api/documents/{id}`: Get extraction results for a specific document.
- `GET /api/usage`: Get current usage and tier limits.
