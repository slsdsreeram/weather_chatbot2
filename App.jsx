
import React, { useState, useEffect, useRef } from 'react';

function App() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const ws = useRef(null);
  const messagesEndRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    // Ensure this matches your FastAPI backend's WebSocket endpoint
    const backendHost = 'localhost:8000'; 
    const websocketUrl = `${protocol}//${backendHost}/ws`;

    ws.current = new WebSocket(websocketUrl);

    ws.current.onopen = () => {
      console.log('WebSocket connected');
      setIsConnected(true);
    };

    ws.current.onmessage = (event) => {
      console.log('Received message:', event.data);
      setIsLoading(false); // Stop loading when response received
      try {
        const data = JSON.parse(event.data);
        setMessages((prevMessages) => [...prevMessages, { sender: data.sender, text: data.message }]);
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error);
        setMessages((prevMessages) => [...prevMessages, { sender: 'system', text: 'Error: Could not parse bot response.' }]);
      }
    };

    ws.current.onclose = () => {
      console.log('WebSocket disconnected');
      setIsConnected(false);
    };

    ws.current.onerror = (error) => {
      console.error('WebSocket error:', error);
      setIsConnected(false);
      setMessages((prevMessages) => [...prevMessages, { sender: 'system', text: 'Connection error! Please ensure the backend is running.' }]);
    };

    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN && inputMessage.trim()) {
      setIsLoading(true); // Start loading when message is sent
      const messageToSend = { message: inputMessage.trim() };
      ws.current.send(JSON.stringify(messageToSend));
      setMessages((prevMessages) => [...prevMessages, { sender: 'user', text: inputMessage.trim() }]);
      setInputMessage(''); // Clear input field
    } else if (!isConnected) {
      alert("Not connected to the chatbot. Please ensure the backend server is running.");
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex items-center justify-center p-4 font-inter">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl flex flex-col h-[70vh] border border-gray-200">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-xl text-center text-xl font-bold tracking-wide">
          My Awesome Chatbot
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-3 custom-scrollbar">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] px-4 py-2 rounded-lg shadow-md break-words ${
                  msg.sender === 'user'
                    ? 'bg-blue-500 text-white rounded-br-none'
                    : msg.sender === 'bot'
                    ? 'bg-gray-200 text-gray-800 rounded-bl-none'
                    : 'bg-yellow-100 text-yellow-800 rounded-lg text-sm italic' // For system messages
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[75%] px-4 py-2 rounded-lg bg-gray-200 text-gray-800 rounded-bl-none shadow-md">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-75"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-150"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className={`text-center py-2 text-sm ${isConnected ? 'text-green-600' : 'text-red-600'}`}>
          {isConnected ? 'Connected' : 'Disconnected'}
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-200 rounded-b-xl flex items-center gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200 text-gray-800"
            disabled={!isConnected || isLoading}
          />
          <button
            onClick={sendMessage}
            className={`px-5 py-3 rounded-lg font-semibold text-white transition duration-300 ease-in-out transform hover:scale-105 shadow-lg
              ${isConnected && !isLoading ? 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800' : 'bg-gray-400 cursor-not-allowed'}
            `}
            disabled={!isConnected || isLoading}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
