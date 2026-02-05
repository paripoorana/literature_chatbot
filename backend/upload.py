from langchain_community.document_loaders import PyPDFLoader

file_path = "D:/Intenship/python task/project/backend/literature.pdf"
loader = PyPDFLoader(file_path)

docs = loader.load_and_split()
print(len(docs))

from langchain_ollama import OllamaEmbeddings
from langchain_qdrant import QdrantVectorStore

embeddings = OllamaEmbeddings(
    model="llama3.2:1b",
)

url = ""
api_key = ""
qdrant = QdrantVectorStore.from_documents(
    docs,
    embeddings,
    url=url,
    api_key=api_key,
    collection_name="literature",
)