import psycopg2
from psycopg2.extras import RealDictCursor
from dotenv import load_dotenv
import os

load_dotenv()

try:
    conn = psycopg2.connect(
        host="localhost",
        database="rag_db",
        user="postgres",
        password="sudhirrag2025", 
        cursor_factory=RealDictCursor
    )
    cur = conn.cursor()
    print("Successfully connected to PostgreSQL database 'rag_db'")

    
    try:
        cur.execute("CREATE EXTENSION IF NOT EXISTS vector;")
        conn.commit()
        print("pgvector extension enabled/confirmed")
    except Exception as e:
        conn.rollback()
        print(f"Warning: Could not enable vector extension: {e}")
        print("   → Make sure pgvector is installed in PostgreSQL")

    
    try:
        cur.execute("""
            CREATE TABLE IF NOT EXISTS documents (
                id SERIAL PRIMARY KEY,
                file_name TEXT NOT NULL,
                chunk_text TEXT NOT NULL,
                embedding VECTOR(384)
            );
        """)
        conn.commit()
        print("Table 'documents' created or already exists")

      
        cur.execute("""
            CREATE INDEX IF NOT EXISTS documents_embedding_idx 
            ON documents USING hnsw (embedding vector_cosine_ops);
        """)
        conn.commit()
        print("HNSW index on embedding created")

    except Exception as e:
        conn.rollback()
        print(f"ERROR creating table or index: {e}")

except Exception as e:
    print(f"FAILED to connect to database: {e}")
    print("Check:")
    print("   - Is PostgreSQL running?")
    print("   - Does database 'rag_db' exist?")
    print("   - Is password correct?")
    raise