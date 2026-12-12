# ============================================================
# FILE: backend/main.py
# PURPOSE: This is the main backend server using FastAPI.
#          It receives user input from the frontend,
#          calls the LLM to generate itineraries,
#          and saves/loads them from a JSON file.
# ============================================================

import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from itinerary_generator import generate_itinerary
from storage import save_itinerary, load_all_itineraries
import uvicorn

# Create the FastAPI app
app = FastAPI(title="GunGen AI – Travel Itinerary Generator")

# -------------------------------------------------------
# CORS: This allows your frontend (HTML file) to talk
#       to this backend. Without this, browsers block it.
# -------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in os.getenv("FRONTEND_URLS", "*").split(",") if origin.strip()],
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------------------------------
# This defines what data the frontend will send us.
# Pydantic automatically validates the data types.
# -------------------------------------------------------
class TripRequest(BaseModel):
    destination: str       # e.g., "Paris"
    days: int              # e.g., 5
    budget: str            # e.g., "Medium ($100/day)"
    interests: str         # e.g., "Museums, Food, History"

# -------------------------------------------------------
# ROUTE 1: POST /generate
# Called when user clicks "Generate Itinerary"
# -------------------------------------------------------
@app.post("/generate")
async def generate(trip: TripRequest):
    """
    Receives trip details, generates an itinerary using LLM,
    saves it, and returns it to the frontend.
    """
    try:
        # Call our LangChain-powered generator
        itinerary_text = generate_itinerary(
            destination=trip.destination,
            days=trip.days,
            budget=trip.budget,
            interests=trip.interests
        )

        # Save to our JSON storage file
        saved = save_itinerary(
            destination=trip.destination,
            days=trip.days,
            budget=trip.budget,
            interests=trip.interests,
            itinerary=itinerary_text
        )

        return {
            "success": True,
            "itinerary": itinerary_text,
            "id": saved["id"]
        }

    except Exception as e:
        # If something goes wrong, return an error message
        raise HTTPException(status_code=500, detail=str(e))


# -------------------------------------------------------
# ROUTE 2: GET /history
# Called to fetch all previously saved itineraries
# -------------------------------------------------------
@app.get("/history")
async def get_history():
    """
    Returns all saved itineraries from the JSON file.
    """
    all_trips = load_all_itineraries()
    return {"success": True, "history": all_trips}


# -------------------------------------------------------
# Run the server when you execute: python main.py
# -------------------------------------------------------
if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=int(os.getenv("PORT", "8000")))
