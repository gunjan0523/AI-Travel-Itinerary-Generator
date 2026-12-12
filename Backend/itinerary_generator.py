import os
from langchain_groq import ChatGroq
from langchain.prompts import ChatPromptTemplate
from dotenv import load_dotenv

# Use full path to find .env file
dotenv_path = os.path.join(os.path.dirname(__file__), '.env')
load_dotenv(dotenv_path)

def generate_itinerary(destination: str, days: int, budget: str, interests: str) -> str:

    # Read the API key
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise RuntimeError("GROQ_API_KEY is not configured. Set it in the hosting platform environment variables.")

    # Initialize Groq LLM
    llm = ChatGroq(
        model="llama-3.3-70b-versatile",
        temperature=0.7,
        groq_api_key=api_key
    )

    # Create the prompt
    prompt_template = ChatPromptTemplate.from_messages([
        ("system", """You are an expert travel planner.
        Create detailed, practical, and exciting travel itineraries.
        Format your response clearly with each day on a new section.
        Be specific about places, timings, and tips."""),

        ("human", """Please create a {days}-day travel itinerary for {destination}.

Budget: {budget}
Interests: {interests}

Format the response EXACTLY like this:
---
🌍 {destination} — {days}-Day Itinerary
Budget: {budget} | Interests: {interests}
---

Day 1: [Theme for the day]
Morning: [Activity + tip]
Afternoon: [Activity + tip]
Evening: [Activity + tip]
🍽️ Food Recommendation: [Restaurant or dish]
💡 Pro Tip: [Useful local tip]

[Repeat for each day]

---
✈️ General Tips for {destination}:
- [3-4 general travel tips]
---
""")
    ])

    # Run the chain
    chain = prompt_template | llm
    response = chain.invoke({
        "destination": destination,
        "days": days,
        "budget": budget,
        "interests": interests
    })
    return response.content
