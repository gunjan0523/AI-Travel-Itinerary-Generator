# ✈️ GunGen AI – AI-Powered Travel Itinerary Generator

**Plan your dream trip in seconds with AI!**

GunGen AI is an AI-powered travel planning web application that generates personalized, day-by-day travel itineraries based on destination, trip duration, budget, and user interests.

## 🌍 Project Overview

Planning a trip involves researching destinations, finding attractions, organizing activities, and managing expenses. GunGen AI simplifies this process by using Large Language Models (LLMs) to generate customized travel itineraries.

Users can enter their travel preferences and receive a structured itinerary containing daily activities, food recommendations, and practical travel tips.

The application also includes a Past Trips feature that allows users to access previously generated itineraries.

## ✨ Key Features

- **AI-Powered Itinerary Generation:** Generates personalized travel plans using an LLM.
- **Destination-Based Planning:** Create itineraries for preferred travel destinations.
- **Flexible Trip Duration:** Generate travel plans for 1–14 days.
- **Budget-Based Customization:** Choose from different budget preferences.
- **Interest-Based Recommendations:** Customize trips based on interests such as food, history, culture, nature, adventure, and photography.
- **Day-Wise Scheduling:** Organizes activities into morning, afternoon, and evening.
- **Food Recommendations:** Includes destination-specific food suggestions.
- **Travel Tips:** Provides useful tips for each destination.
- **Past Trips History:** Stores previously generated itineraries for later access.
- **Interactive Interface:** Simple and visually engaging travel planning experience.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| CSS3 | Styling and responsive interface |
| JavaScript | Frontend functionality and API integration |
| Python | Backend development |
| FastAPI | REST API development |
| LangChain | LLM integration and prompt management |
| Groq API | AI model access |
| Llama 3.3 70B Versatile | Itinerary generation |
| JSON | Trip history storage |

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

1. The user enters a destination, trip duration, budget, and preferred interests.
2. JavaScript collects the travel preferences and sends them to the FastAPI backend.
3. FastAPI validates the incoming request.
4. LangChain processes the prompt and communicates with the Groq API.
5. The Llama 3.3 70B Versatile model generates a personalized itinerary.
6. The generated itinerary is returned to the frontend and displayed to the user.
7. Trip details are stored in a JSON file and can be retrieved through the Past Trips feature.

## 🔌 API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/generate` | Generates and saves a personalized itinerary |
| GET | `/history` | Retrieves previously generated itineraries |
| GET | `/docs` | Opens interactive FastAPI API documentation |

### Example Request

```json
{
  "destination": "Goa",
  "days": 3,
  "budget": "Medium",
  "interests": "Beaches, Food, Adventure"
}
```

## 🚀 Installation and Local Setup

### Prerequisites

- Python 3.10+
- A Groq API key
- A modern web browser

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

Create a `.env` file inside the Backend directory:

```env
GROQ_API_KEY=your_groq_api_key
```

**Important:** Never upload your `.env` file or expose your API key publicly.

### 5. Start the Backend Server

```bash
uvicorn main:app --reload
```

The backend will run at:

`http://localhost:8000`

API documentation:

`http://localhost:8000/docs`

### 6. Run the Frontend

Open `Frontend/index.html` in your web browser after configuring the API URL in the frontend JavaScript to point to your running backend.

## ☁️ Deployment

The application is designed for cloud deployment using:

- **GitHub:** Source code management and version control.
- **Render:** Python FastAPI backend hosting.
- **Vercel:** Frontend hosting and public website access.

### Live Demo

🔗 Coming soon!

## 🔮 Future Enhancements

- Integration with interactive maps and navigation.
- Real-time weather information.
- Hotel and transportation recommendations.
- More advanced budget estimation.
- Improved itinerary personalization.
- Persistent cloud-based trip history storage.





*Built with curiosity, creativity, and a passion for Artificial Intelligence.*
