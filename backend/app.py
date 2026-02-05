from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from langchain_ollama import OllamaEmbeddings
from langchain_qdrant import QdrantVectorStore
from llm import get_response

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class QuestionRequest(BaseModel):
    question: str

embeddings = OllamaEmbeddings(model="llama3.2:1b")

qdrant = QdrantVectorStore.from_existing_collection(
    embedding=embeddings,
    collection_name="literature",
    url="",
    api_key="",
    validate_collection_config=False
)

@app.post("/chat")
def chat(req: QuestionRequest):
    results = qdrant.similarity_search(req.question, k=2)

    prompt = f"""
    You are a literature expert chatbot.
    Answer clearly with examples when possible.

    Question: {req.question}
    Context: {results}
    """

    answer = get_response(prompt)
    return {"answer": answer}
