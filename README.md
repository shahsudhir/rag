# simple-rag-system-assessment
A fullstack Retrieval-Augmented Generation (RAG) application that allows users to upload documents (PDF, TXT, Markdown) and ask questions about their content via a modern chat interface.
Built as a technical assessment submission.

## Features
- Upload documents (PDF, TXT, MD)
- Text extraction and intelligent chunking
- Semantic search using FAISS vector database with persistence
- Question answering powered by Google Gemini (free tier)
- Clean, responsive chat UI with real-time feedback
- Grounded answers with hallucination prevention


### Frontend
- React
- Tailwind CSS
- Vite

Markdown## Project Structure

The project is organized as a monorepo with separate backend and frontend folders:

- **backend/**  
  Contains the FastAPI server
  - `main.py` – entry point with routes and CORS
  - `app/rag.py` – core RAG logic (text extraction, chunking, Gemini calls)
  - `app/vector_store.py` – FAISS implementation with persistence
  - `requirements.txt` – all Python dependencies
  - `.env.example` – template for API key

- **frontend/**  
  React app with Vite and Tailwind
  - `src/App.jsx` – main chat interface logic
  - `src/components/` – reusable UI components (Header, FileUploader, MessageList, etc.)
  - `src/main.jsx` – entry point
  - `package.json` and `tailwind.config.js`

- Root files:
  - `README.md` – setup and run instructions (this file)
  - `DOC.md` – explanation of architecture and key decisions
 

## Setup & Run Instructions

### Backend
```bash
cd backend
python -m venv venv
source venv/Scripts/activate    # Windows Git Bash
# .\venv\Scripts\activate       # Windows CMD/PowerShell
pip install -r requirements.txt


# Create .env from example
cp .env.example .env

# Add your Gemini API key to .env
GEMINI_API_KEY=AIzaSyCgsxOq_g5POIIMe0diNWoOPohhe4K8JcE


Frontend
cd frontend
npm install
npm run dev


Run backend:
uvicorn main:app --reload

```
Usage

Start backend and frontend
Upload a document
Wait for "Processed X chunks" message
Ask questions in the chat
Get accurate, grounded answers

Troubleshooting

Backend not connecting? Make sure it's running on port 8000
API key error? Generate a new key from https://aistudio.google.com/app/apikey
Short answers? Some PDFs contain only metadata — try TXT files for testing

Thank you for reviewing my submission!
I'm ready to discuss the implementation, architecture, and design decisions in the technical interview.
— Sudhir Shah













  
