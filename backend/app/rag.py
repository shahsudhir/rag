import os
from dotenv import load_dotenv
from langchain_text_splitters import RecursiveCharacterTextSplitter
from pypdf import PdfReader
from sentence_transformers import SentenceTransformer
from google import genai 

from .vector_store import add_chunks, retrieve




load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
if not API_KEY:
    raise ValueError("API key not found! Set GEMINI_API_KEY (preferred) or GOOGLE_API_KEY in your .env file")


client = genai.Client(api_key=API_KEY)


embedder = SentenceTransformer("all-MiniLM-L6-v2")



splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=100)

def extract_text(file_path: str) -> str:
    file_path_lower = file_path.lower()
    if file_path_lower.endswith(".pdf"):
        reader = PdfReader(file_path)
        text = "\n".join(page.extract_text() or "" for page in reader.pages)
    else:
        encodings = ['utf-8', 'utf-8-sig', 'latin-1', 'cp1252']
        for enc in encodings:
            try:
                with open(file_path, "r", encoding=enc) as f:
                    return f.read()
            except UnicodeDecodeError:
                continue
        raise ValueError("Cannot decode file")
    return text.replace('\x00', '').strip()

def process_document(file_path: str, file_name: str) -> str:
    text = extract_text(file_path)
    if not text.strip():
        raise ValueError("Empty document")
    
    chunks = splitter.split_text(text)
    add_chunks(chunks, file_name)
    return f"Processed {len(chunks)} chunks from '{file_name}'"

def generate_answer(question: str) -> str:
    chunks, error = retrieve(question, top_k=5, threshold=0.25)
    if error:
        return error
    
    context = "\n\n".join(chunks)
    prompt = f"""
You are an expert Q A expert analyst. Answer the question based on the provided document context.

If the information is directly present or can be reasonably inferred from the context, provide a detailed, natural answer.

If the information is not present, say "The document does not contain this information."

Context:
{context}

Question: {question}

Provide a clear, professional answer:
"""

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )
        return response.text.strip()
    except Exception as e:
        return f"Error: {str(e)}"
