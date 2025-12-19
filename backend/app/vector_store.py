import faiss
import numpy as np
import os
from sentence_transformers import SentenceTransformer
from typing import List, Tuple, Optional


embedder = SentenceTransformer("all-MiniLM-L6-v2")
dimension = 384


chunks: List[str] = []
file_names: List[str] = []


index = faiss.IndexFlatIP(dimension)


INDEX_FILE = "faiss_index.index"
METADATA_FILE = "faiss_metadata.npz"


def add_chunks(new_chunks: List[str], new_file_name: str):
    
    global index, chunks, file_names

    if not new_chunks:
        print("Warning: No chunks provided to add.")
        return

    
    embeddings = embedder.encode(new_chunks)
    embeddings = np.array(embeddings).astype("float32")
    faiss.normalize_L2(embeddings)  

    
    index.add(embeddings)

    
    chunks.extend(new_chunks)
    file_names.extend([new_file_name] * len(new_chunks))

    
    faiss.write_index(index, INDEX_FILE)
    np.savez(METADATA_FILE, chunks=np.array(chunks, dtype=object), file_names=np.array(file_names, dtype=object))

    print(f"Added {len(new_chunks)} chunks from '{new_file_name}'. Total chunks: {len(chunks)}")


def retrieve(question: str, top_k: int = 5, threshold: float = 0.25) -> Tuple[Optional[List[str]], Optional[str]]:
    
    if index.ntotal == 0 or len(chunks) == 0:
        return None, "No documents have been uploaded yet. Please upload a document first."

    
    q_emb = embedder.encode([question]).astype("float32")
    faiss.normalize_L2(q_emb)

    
    distances, indices = index.search(q_emb, top_k)

    print("\n--- Retrieval Results ---")
    relevant_chunks = []

    for i, (score, idx) in enumerate(zip(distances[0], indices[0])):
        if idx == -1 or idx >= len(chunks):
            break

        similarity = float(score)
        print(f"{i+1}. Chunk {idx} | Similarity: {similarity:.3f} | File: {file_names[idx]}")
        print(f"   Preview: {chunks[idx][:200].replace('\n', ' ')}...\n")

        if similarity >= threshold:
            relevant_chunks.append(chunks[idx])

    if not relevant_chunks:
        max_sim = float(distances[0][0]) if len(distances[0]) > 0 else 0.0
        print(f"No chunks above threshold ({threshold}). Best score: {max_sim:.3f}")
        return None, "No relevant information found in the document (low confidence)."

    print(f"Returning {len(relevant_chunks)} relevant chunks.\n")
    return relevant_chunks, None



if os.path.exists(INDEX_FILE):
    try:
        index = faiss.read_index(INDEX_FILE)
        if os.path.exists(METADATA_FILE):
            data = np.load(METADATA_FILE, allow_pickle=True)
            chunks = list(data["chunks"])
            file_names = list(data["file_names"])
            print(f"Loaded FAISS index with {index.ntotal} vectors and {len(chunks)} chunks from disk.")
        else:
            print("Warning: FAISS index exists but metadata missing. Starting with empty chunks.")
            chunks.clear()
            file_names.clear()
    except Exception as e:
        print(f"Error loading FAISS index: {e}. Starting fresh.")
        chunks.clear()
        file_names.clear()
else:
    print("No existing FAISS index found. Starting fresh.")