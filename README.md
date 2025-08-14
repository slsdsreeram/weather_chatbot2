# weather_chatbot2

💬 Real-Time Intent-Based Chatbot
This project demonstrates a real-time, intent-based chatbot with a FastAPI backend and a React frontend. It uses WebSockets for instantaneous communication, allowing users to interact with a bot that can understand specific commands like getting weather forecasts, telling jokes, and performing arithmetic operations.

✨ Features
Real-Time Communication: Utilizes WebSockets for instant, bidirectional communication between the client and server.

Intent Recognition: The backend processes natural language queries to identify user intent (e.g., "weather," "joke," "add numbers").

Dynamic Argument Extraction: Extracts necessary parameters from user queries (e.g., city name for weather, numbers for addition).

Modular Backend: Cleanly separated functions for different chatbot actions, making it easy to extend.

Interactive Frontend: A responsive and visually appealing chat interface built with React and styled using Tailwind CSS.

Custom Background: Features a custom background image for an enhanced user experience.

🛠️ Technologies Used
Backend
FastAPI: A modern, fast (high-performance) web framework for building APIs with Python 3.7+.

Uvicorn: An ASGI server to run the FastAPI application.

WebSockets: For real-time, persistent connections.

Python: The core language for the backend logic.

Frontend
React: A JavaScript library for building user interfaces.

Vite: A fast build tool that significantly improves frontend development experience.

Tailwind CSS: A utility-first CSS framework for rapidly building custom designs.

🚀 Getting Started
Follow these steps to get your chatbot up and running on your local machine.

Prerequisites
Python 3.8+: Make sure Python is installed on your system.

Node.js & npm: Ensure Node.js (which includes npm) is installed.

1. Project Setup
First, create the main project directory and navigate into it. Then, set up the backend and frontend subdirectories.

# Create the main project folder
mkdir my-chatbot-project
cd my-chatbot-project

# Create backend directory and its files
mkdir backend
cd backend
# Create main.py (copy content from Canvas)
# Create requirements.txt (copy content from Canvas)
cd .. # Go back to my-chatbot-project

# Create frontend directory and its files
mkdir frontend
cd frontend
# Create public/ (and put your background image inside, e.g., vite.svg or your custom image)
mkdir public
# Create src/
mkdir src
# Create App.jsx, index.css, main.jsx inside src/ (copy content from Canvas)
# Create .gitignore, index.html, package.json, postcss.config.js, tailwind.config.js, vite.config.js in frontend/ (copy content from Canvas)
cd .. # Go back to my-chatbot-project

Important: Ensure you copy the provided code snippets for main.py, requirements.txt, and all frontend files (App.jsx, index.html, package.json, etc.) into their respective locations.

2. Backend Setup & Run
Open a new terminal window for the backend.

# Navigate to the backend directory
cd backend

# 1. Create a Python Virtual Environment (recommended for dependency isolation)
python -m venv venv

# 2. Activate the Virtual Environment
# For Windows PowerShell:
.\venv\Scripts\Activate
# For macOS/Linux:
# source venv/bin/activate

# 3. Install Backend Dependencies
pip install -r requirements.txt

# 4. Run the Backend Server
uvicorn main:app --reload

Leave this terminal window open. Your backend server will now be running on http://127.0.0.1:8000.

3. Frontend Setup & Run
Open a separate, new terminal window for the frontend.

# Navigate to the frontend directory
cd frontend

# 1. Install Node.js Dependencies
npm install

# 2. Run the Frontend Development Server
npm run dev

After running this, Vite will typically start the frontend server on http://localhost:5173/ (or a different port if 5173 is in use, e.g., 5174).

🌐 Usage
Once both the backend (FastAPI) and frontend (React) servers are running, open your web browser and navigate to the frontend URL (e.g., http://localhost:5173/).

You will see the chatbot interface. Type your queries in the input field.

Example Queries:

What is the weather in London?

Tell me a joke.

Add 15 and 27.

Sum of 5.5 and 10.25.

How are you? (This will trigger the unknown intent response)

📈 Future Enhancements
This project provides a solid foundation. Here are some ideas for further development:

Advanced NLP: Integrate more sophisticated NLP libraries like spaCy or leverage pre-trained language models for better intent classification and entity extraction, allowing for more natural and diverse conversations.

External API Integration: Connect chatbot functions (e.g., get_weather) to real-world APIs for live data.

Conversation State Management: Implement a mechanism to maintain conversation context across multiple turns.

Database Integration: Store chat history or user preferences in a database.

Error Handling & Logging: Enhance robust error handling and comprehensive logging for production environments.

Deployment: Deploy the backend to a cloud platform (e.g., Google Cloud Run, AWS EC2, Heroku) and the frontend to a static hosting service (e.g., Netlify, Vercel).

Voice Interface: Add speech-to-text and text-to-speech capabilities for a voice-enabled chatbot experience.
