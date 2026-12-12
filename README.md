# ✈️ GunGen AI – Travel Itinerary Generator

An AI-powered travel planning web application that generates personalized, day-by-day travel itineraries based on destination, budget, trip duration, and user interests.

## 🌍 About the Project

GunGen AI is designed to make travel planning easier, smarter, and more personalized.

Users can enter their preferred destination, number of travel days, budget range, and interests. The application uses an AI-powered backend to generate a customized itinerary with daily activities, food recommendations, and practical travel tips.

The application also provides a past-trips feature to access previously generated itineraries.

## ✨ Key Features

- **AI-Powered Itinerary Generation:** Creates personalized travel plans using an LLM.
- **Destination-Based Planning:** Generate itineraries for your preferred destinations.
- **Budget-Based Recommendations:** Supports budget, mid-range, and luxury travel preferences.
- **Flexible Trip Duration:** Generate plans for trips of different lengths.
- **Interest-Based Customization:** Supports history, culture, food, nature, photography, adventure, shopping, and more.
- **Day-by-Day Planning:** Provides morning, afternoon, and evening activities.
- **Food Recommendations:** Suggests local dishes and food experiences.
- **Travel Tips:** Provides useful destination-specific tips.
- **Past Trips History:** Stores and displays previously generated itineraries.

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Python, FastAPI |
| AI Integration | LangChain, Groq API |
| Language Model | Llama 3.3 70B Versatile |
| Data Storage | JSON |

## 🏗️ Project Architecture

```text
AI-Travel-Itinerary-Generator/
│
├── Frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── Backend/
│   ├── main.py
│   ├── itinerary_generator.py
│   ├── storage.py
│   ├── requirements.txt
│   └── itineraries.json
│
├── .gitignore
└── README.md
```

## ⚙️ How It Works

1. Users enter their destination and travel preferences.
2. The frontend sends the trip details to the FastAPI backend.
3. The backend processes the request using LangChain.
4. Groq API connects to the Llama 3.3 70B Versatile model to generate the itinerary.
5. The generated itinerary is returned to the frontend.
6. The application saves generated itineraries and displays past trips.

## 🚀 Getting Started

### Prerequisites

- Python 3.10 or above
- A Groq API key
- Web browser

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/AI-Travel-Itinerary-Generator.git
```

### 2. Navigate to the Backend

```bash
cd AI-Travel-Itinerary-Generator/Backend
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file inside the Backend folder:

```env
GROQ_API_KEY=your_groq_api_key
```

Never upload your `.env` file or expose your API key publicly.

### 5. Start the Backend

```bash
uvicorn main:app --reload
```

The backend will run at:

`http://localhost:8000`

API documentation:

`http://localhost:8000/docs`

### 6. Launch the Frontend

Open `Frontend/index.html` in your browser after configuring the frontend API URL to point to your running backend.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/generate` | Generates a personalized travel itinerary |
| GET | `/history` | Retrieves previously generated itineraries |

## ☁️ Deployment

The application uses separate hosting services:

- **Frontend:** Vercel
- **Backend:** Render
- **Source Code:** GitHub

Live Demo: ADD-YOUR-VERCEL-URL

## 🔮 Future Enhancements

- Interactive maps and route recommendations.
- Real-time weather integration.
- Hotel and transportation recommendations.
- Improved itinerary personalization.
- Persistent cloud-based storage for trip history.



*Built with creativity and a passion for AI-powered applications.*
