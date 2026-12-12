# ✈️ GunGen AI – Travel Itinerary Generator

An AI-powered travel planning web application that creates personalized, day-by-day itineraries based on destination, trip duration, budget, and interests.

## Features
- AI-generated travel itineraries using the Groq API and Llama 3.3 70B Versatile model.
- Destination, duration, budget, and interest-based trip customization.
- Morning, afternoon, and evening activity suggestions, food recommendations, and travel tips.
- Past-trip history.

## Tech Stack
- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** Python, FastAPI, Uvicorn
- **LLM integration:** LangChain, Groq API (Llama 3.3 70B Versatile)
- **Storage:** JSON file (demo storage)

## Project Structure
```text
AI-Travel-Itinerary-Generator/
├── Frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── config.js
├── Backend/
│   ├── main.py
│   ├── itinerary_generator.py
│   ├── storage.py
│   ├── requirements.txt
│   ├── .python-version
│   └── itineraries.json
├── .gitignore
└── README.md
```

## Run Locally
### 1. Backend
```bash
cd Backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
```
Create `Backend/.env` (never commit this file):
```env
GROQ_API_KEY=your_groq_api_key
FRONTEND_URLS=http://127.0.0.1:5500,http://localhost:5500
```
Start the API from the `Backend` directory:
```bash
uvicorn main:app --reload
```
API docs: http://localhost:8000/docs

### 2. Frontend
Open `Frontend/index.html` with VS Code Live Server or another static web server. `Frontend/config.js` defaults to `http://localhost:8000`.

## Deploy
This is a split frontend/backend application, so deploy the two folders separately:

### Backend – Render
- Create a new **Web Service** from this GitHub repository.
- Set **Root Directory** to `Backend`.
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Add environment variable `GROQ_API_KEY` with your newly generated Groq API key.
- After deploying the frontend, set `FRONTEND_URLS` to your Vercel site URL (for example, `https://your-project.vercel.app`).

### Frontend – Vercel
- Import this GitHub repository into Vercel.
- Set **Root Directory** to `Frontend`.
- Select **Other** as the framework preset; no build command is needed.
- Set the output directory to `.` if prompted.
- After Render is deployed, update `Frontend/config.js` so `window.API_BASE_URL` contains your Render service URL, then commit and push the change.

## Important Notes
- Never commit `.env`, API keys, or other credentials. If a key was ever included in a shared ZIP or repository, revoke it and create a replacement before deployment.
- The current history implementation stores data in a local JSON file. On typical free cloud hosting, local files may be temporary and can be reset when the service restarts or redeploys. Use a managed database for durable, multi-user history.
- The app makes AI requests using your Groq API key. Monitor usage and set provider-side limits where available.

## Author
**Gunjan Walke** – Information Technology Undergraduate

GitHub: https://github.com/YOUR-USERNAME

---
⭐ If you find this project interesting, consider starring the repository.
