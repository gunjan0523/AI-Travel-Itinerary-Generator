# ✈️ AI Travel Itinerary Generator
### Full Stack Project | HTML + CSS + JS + FastAPI + LangChain + OpenAI

---

## 📁 FOLDER STRUCTURE

```
ai-travel-itinerary/
│
├── backend/                   ← Python FastAPI server
│   ├── main.py                ← Main server file (API routes)
│   ├── itinerary_generator.py ← LangChain + OpenAI logic
│   ├── storage.py             ← Save/load itineraries from JSON
│   ├── requirements.txt       ← Python packages to install
│   ├── .env                   ← Your secret API key (don't share!)
│   └── itineraries.json       ← Auto-created when you generate trips
│
└── frontend/                  ← HTML/CSS/JS frontend
    ├── index.html             ← Main webpage
    ├── style.css              ← All styles
    └── script.js              ← All JavaScript logic
```

---

## 🚀 HOW TO RUN THIS PROJECT (Step by Step)

### STEP 1 — Prerequisites (Install these first)
- **Python 3.10+** → Download from https://python.org
- **VS Code** → Download from https://code.visualstudio.com
- **OpenAI API Key** → Create at https://platform.openai.com/api-keys

---

### STEP 2 — Open the project in VS Code
1. Open VS Code
2. Click **File → Open Folder**
3. Select the `ai-travel-itinerary` folder

---

### STEP 3 — Set up the Backend

Open the VS Code **Terminal** (press `Ctrl + `` ` or go to Terminal → New Terminal)

**Navigate to the backend folder:**
```bash
cd backend
```

**Create a virtual environment** (isolates your project's packages):
```bash
python -m venv venv
```

**Activate the virtual environment:**
- On Windows:
  ```bash
  venv\Scripts\activate
  ```
- On Mac/Linux:
  ```bash
  source venv/bin/activate
  ```

You'll see `(venv)` appear in your terminal — that means it's active!

**Install all required packages:**
```bash
pip install -r requirements.txt
```
(This takes 1-2 minutes. It downloads FastAPI, LangChain, OpenAI, etc.)

---

### STEP 4 — Add your OpenAI API Key

1. In VS Code, open the file `backend/.env`
2. Replace `your_openai_api_key_here` with your actual key:
   ```
   OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxx
   ```
3. Save the file (Ctrl+S)

> ⚠️ **IMPORTANT**: Never share this key. Never upload .env to GitHub!

---

### STEP 5 — Start the Backend Server

Make sure you're still inside the `backend/` folder in the terminal with `(venv)` active, then run:

```bash
python main.py
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
```

✅ **Your backend is now running!**

---

### STEP 6 — Open the Frontend

1. In VS Code, **right-click** on `frontend/index.html`
2. Select **"Open with Live Server"**
   - If you don't have Live Server: Click the Extensions icon (left sidebar) → Search "Live Server" → Install it
3. Your browser will open automatically at `http://127.0.0.1:5500`

> Alternatively, you can just double-click `index.html` to open it in your browser.

---

### STEP 7 — Use the App! 🎉

1. Enter a **destination** (e.g., "Tokyo")
2. Enter **number of days** (e.g., 5)
3. Select your **budget**
4. Check your **interests**
5. Click **"✨ Generate My Itinerary"**
6. Wait 10-20 seconds while the AI generates your trip!

---

## 🧪 TEST THE API DIRECTLY

You can test the backend API without the frontend at:
```
http://localhost:8000/docs
```
This opens FastAPI's automatic documentation where you can test each endpoint.

---

## ❓ TROUBLESHOOTING

| Problem | Solution |
|---------|----------|
| `ModuleNotFoundError` | Make sure `(venv)` is active and you ran `pip install -r requirements.txt` |
| `AuthenticationError` | Your OpenAI API key in `.env` is wrong or missing |
| `CORS error` in browser | Make sure the backend server is running on port 8000 |
| `Connection refused` | Run `python main.py` in the backend folder first |
| `InsufficientQuotaError` | Add billing at https://platform.openai.com/settings/billing |

---

## 📖 HOW THE CODE WORKS (Simple Explanation)

```
User fills form
      ↓
Frontend (script.js) sends form data to backend API
      ↓
Backend (main.py) receives the request
      ↓
itinerary_generator.py builds a prompt and sends it to OpenAI via LangChain
      ↓
OpenAI returns a formatted itinerary text
      ↓
storage.py saves it to itineraries.json
      ↓
Backend sends the itinerary back to frontend
      ↓
Frontend displays it to the user ✅
```

---

## 💡 WHAT YOU LEARNED BY BUILDING THIS

- ✅ REST APIs with FastAPI (GET, POST routes)
- ✅ LLM prompt engineering with LangChain
- ✅ Frontend ↔ Backend communication (fetch API)
- ✅ Environment variables for API key security
- ✅ Simple data persistence with JSON files
- ✅ Pydantic data validation
- ✅ Async/await in Python and JavaScript

---

*Built for IT Engineering Final Year Project | Powered by LangChain + OpenAI GPT-4o-mini*