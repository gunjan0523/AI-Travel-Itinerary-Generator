import json
import os
import uuid
from datetime import datetime

STORAGE_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "itineraries.json")

def load_all_itineraries() -> list:
    if not os.path.exists(STORAGE_FILE):
        return []
    with open(STORAGE_FILE, "r", encoding="utf-8") as f:
        try:
            data = json.load(f)
            return data
        except json.JSONDecodeError:
            return []

def save_itinerary(destination: str, days: int, budget: str, interests: str, itinerary: str) -> dict:
    existing = load_all_itineraries()
    new_record = {
        "id": str(uuid.uuid4())[:8],
        "destination": destination,
        "days": days,
        "budget": budget,
        "interests": interests,
        "itinerary": itinerary,
        "created_at": datetime.now().strftime("%Y-%m-%d %H:%M")
    }
    existing.append(new_record)
    with open(STORAGE_FILE, "w", encoding="utf-8") as f:
        json.dump(existing, f, indent=2, ensure_ascii=False)
    return new_record
