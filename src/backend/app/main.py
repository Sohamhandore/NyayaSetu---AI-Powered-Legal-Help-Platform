from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="NyayaSetu API", description="AI-powered legal help platform for citizens in India")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to NyayaSetu API"}

class LegalQuery(BaseModel):
    query: str

@app.post("/api/legal-query")
async def process_legal_query(query_data: LegalQuery):
    # This is a placeholder for the actual NLP/LLM processing
    # In the future, this will connect to LangChain and other NLP services
    return {
        "query": query_data.query,
        "response": "This is a placeholder response. The backend NLP processing will be implemented in future iterations."
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)