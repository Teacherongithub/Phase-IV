import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your Gemini Chatbot. How can I help you?", user: 'Bot' }
  ]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { text: input, user: 'You' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { text: data.response, user: 'Bot' }]);
    } catch (err) {
      setMessages(prev => [...prev, { text: "Error connecting to backend.", user: 'Bot' }]);
    }
  };

  return (
    <div className="App">
      <div className="chat-window">
        <div className="messages">
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.user === 'You' ? 'user' : 'bot'}`}>
              <strong>{m.user}:</strong> {m.text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        <form onSubmit={sendMessage} className="input-box">
          <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask me anything..." />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}

export default App;