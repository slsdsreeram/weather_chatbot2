# main.py
# Install dependencies: pip install fastapi uvicorn websockets python-dotenv

import re
import json
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import os # For environment variables, if needed later

# 1. Function Definitions: Simulate chatbot actions
def get_weather(location: str) -> str:
    """Simulates getting a weather forecast for a given location."""
    if not location:
        return "Please provide a location for the weather forecast."
    clean_location = location.strip().title()
    return f"The simulated weather forecast for {clean_location} is sunny with a gentle breeze, 75°F (24°C). Perfect weather!"

def get_joke() -> str:
    """Returns a pre-written joke."""
    return "Why don't scientists trust atoms? Because they make up everything! 😂"

def add_numbers(num1_str: str, num2_str: str) -> str:
    """Accepts two numbers (as strings) and returns their sum."""
    try:
        num1 = float(num1_str)
        num2 = float(num2_str)
        result = num1 + num2
        
        if result == int(result):
            return f"The sum of {num1_str} and {num2_str} is {int(result)}."
        else:
            return f"The sum of {num1_str} and {num2_str} is {result}."
    except ValueError:
        return "Oops! I need two valid numbers to add. Could you please provide them?"

# 2. Intent Recognition (The "API Router" Logic)
def api_router_logic(query: str):
    """
    Processes a user's text query, determines intent, and routes to the appropriate function.
    Returns a dictionary containing the intent, parameters, and the direct string response.
    """
    intents = {
        'weather': {
            'function': get_weather,
            'pattern': r'weather in (.*)',
            'args_group_indices': [1]
        },
        'joke': {
            'function': get_joke,
            'pattern': r'(tell me a joke|give me a joke|joke)',
            'args_group_indices': []
        },
        'add': {
            'function': add_numbers,
            'pattern': r'add (\d+(\.\d+)?) and (\d+(\.\d+)?)',
            'args_group_indices': [1, 3]
        },
        'sum': {
            'function': add_numbers,
            'pattern': r'sum of (\d+(\.\d+)?) and (\d+(\.\d+)?)',
            'args_group_indices': [1, 3]
        }
    }

    normalized_query = query.lower().strip()

    for intent_name, details in intents.items():
        match = re.search(details['pattern'], normalized_query)
        if match:
            extracted_args = [match.group(idx) for idx in details['args_group_indices']]
            response_message = details['function'](*extracted_args)
            
            return {
                "intent": intent_name,
                "parameters": extracted_args,
                "response": response_message
            }

    return {
        "intent": "unknown",
        "parameters": [],
        "response": "I'm sorry, I didn't quite catch that. Could you try rephrasing? I can tell you the weather, a joke, or add numbers for you. For example: 'weather in London', 'tell me a joke', or 'add 15 and 27.5'."
    }

# FastAPI Application Initialization
app = FastAPI(
    title="Real-time Chatbot Backend",
    description="A WebSocket-powered backend for a simple intent-based chatbot.",
    version="1.0.0",
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"], # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    print("WebSocket client connected.")
    
    await websocket.send_json({"sender": "bot", "message": "Hello! How can I assist you today? Try 'weather in London', 'tell me a joke', or 'add 5 and 10'."})

    try:
        while True:
            data = await websocket.receive_text()
            
            try:
                message_obj = json.loads(data)
                user_message = message_obj.get("message", "").strip()
                
                if not user_message:
                    continue

                print(f"Received user message: '{user_message}'")
                
                response_data = api_router_logic(user_message)
                
                bot_response = {"sender": "bot", "message": response_data["response"]}
                await websocket.send_json(bot_response)

            except json.JSONDecodeError:
                print(f"Received non-JSON data: {data}")
                await websocket.send_json({"sender": "bot", "message": "I received an unreadable message format. Please send valid JSON."})
            except Exception as e:
                print(f"Error processing message: {e}")
                await websocket.send_json({"sender": "bot", "message": "An internal error occurred. Please try again later."})

    except WebSocketDisconnect:
        print("WebSocket client disconnected.")
    except Exception as e:
        print(f"An unexpected error occurred in WebSocket: {e}")

print("FastAPI backend application initializing...")
