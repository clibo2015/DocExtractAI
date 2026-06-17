# DocExtract AI — Architecture Plan

## Overview
Web application that ingests financial documents (invoices, POs, receipts) in any layout and outputs structured data. No per-template training required.

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS
- **Backend API:** FastAPI (Python)
- **Document Extraction Engine:** Python-based ML pipeline
- **Database:** Turso (SQLite)
- **Auth:** Session-based (tiers enforced server-side)
- **Deployment:** TBD

## Data Flow
1. User uploads document (PDF, image) via web UI
2. Backend receives file, queues for processing
3. Extraction engine performs layout analysis + OCR + field extraction
4. Structured JSON returned to frontend
5. User reviews, edits, and exports/posts data

## API Endpoints (Preliminary)
- `POST /api/upload` — upload document(s)
- `GET /api/documents/{id}` — get extraction results
- `GET /api/documents` — list user's documents
- `POST /api/auth/signup` / `POST /api/auth/login`
- `GET /api/usage` — current billing period usage
- `POST /api/integrations/export` — push to accounting software

## Subscription Tiers
- **Starter** — 200 docs/mo, single user
- **Professional** — 1,000 docs/mo, up to 5 users
- **Business** — unlimited, API access, priority support

## Key Design Decisions
- Layout-agnostic extraction: use vision-based model, not template matching
- No credit card for trial — reduce friction
- Results stored for 90 days
