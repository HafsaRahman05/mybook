import React, { useState } from "react";

const Chatbot = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  const handleSend = () => {
    if(input.trim() !== ""){
      setMessages([...messages, input]);
      setInput("");
    }
  };

  return (
    <div className="border-1px solid #ccc padding-10px">
      <div>
        {messages.map((msg, i) => <p key={i}>{msg}</p>)}
      </div>
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Ask about book..."
      />
      <button onClick={handleSend}>Send</button>
    </div>
  );
};

export default Chatbot;
