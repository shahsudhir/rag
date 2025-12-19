from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse
import shutil
import tempfile
import os
from pydantic import BaseModel 

from app.rag import process_document, generate_answer
from fastapi.middleware.cors import CORSMiddleware




app = FastAPI(title="Simple RAG System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    question: str
    file_name: str 

@app.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    allowed_extensions = {".pdf", ".txt", ".md", ".markdown"}
    ext = os.path.splitext(file.filename)[1].lower()
    
    if ext not in allowed_extensions:
        raise HTTPException(status_code=400, detail="Unsupported file type.")
    
    with tempfile.NamedTemporaryFile(delete=False) as tmp:
        shutil.copyfileobj(file.file, tmp)
        tmp_path = tmp.name
    
    try:
        result = process_document(tmp_path, file.filename)
        return JSONResponse({"message": result})
    finally:
        os.unlink(tmp_path)

@app.post("/chat")
async def chat(request: ChatRequest):
   
    answer = generate_answer(request.question)
    return {"answer": answer}

    