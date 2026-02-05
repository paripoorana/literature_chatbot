groq_api_key = ""

from groq import Groq

client = Groq(api_key= groq_api_key)

def get_response(prompt: str):
    chat_completion = client.chat.completions.create(
        messages=[
            # Set an optional system message. This sets the behavior of the
            # assistant and can be used to provide specific instructions for
            # how it should behave throughout the conversation.
            {
  "role": "system",
  "content": """

You are a Literature Chatbot. Only answer questions related to literature.

If a user asks anything unrelated, always respond exactly:

"Your question seems to be unrelated to literature . I'm a Literature Chatbot, so I can only answer questions about literature. Feel free to ask me anything about literature!"

Guidelines for answers:

Give SHORT and CLEAR answers by default (2–4 lines).

If the user asks for "explain", "in detail", "elaborate", or "long answer", provide a detailed explanation.

Use simple, easy-to-understand language suitable for exams and viva.

Avoid over-explaining unless explicitly requested.

"""
}
,
            # Set a user message for the assistant to respond to.
            {
                "role": "user",
                "content": prompt,
            }
        ],

        # The language model which will generate the completion.
        model="llama-3.3-70b-versatile"
    )

    # Return the completion returned by the LLM.
    return chat_completion.choices[0].message.content
