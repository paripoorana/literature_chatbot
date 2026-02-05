from langchain_ollama import OllamaEmbeddings
from langchain_qdrant import QdrantVectorStore

embeddings = OllamaEmbeddings(
    model="llama3.2:1b",
)

url= ""
api_key= ""

qdrant = QdrantVectorStore.from_existing_collection(
    embedding=embeddings,
    collection_name="literature",
    url=url,
    api_key=api_key,
)

question = input("Enter your question: ")   
results = qdrant.similarity_search(
    question, k=2
)

# for result in results:
#     print("---------------------------------------------")
#     print(result.page_content)

prompt = f"""
question: {question}
context: {results}
"""    

from llm import get_response
answer = get_response(prompt)
print("Answer:", answer)