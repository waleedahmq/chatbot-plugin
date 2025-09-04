import React, { useState } from "react";

const Chatbot: React.FC = () => {
  // Your component implementation
  const [messages, setMessages] = useState<string[]>([]);

  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      width: "350px",
      height: "500px",
      display: "flex",
      flexDirection: "column",
      fontFamily: "sans-serif"
    }}>
      <div style={{
        flex: 1,
        padding: "10px",
        overflowY: "auto"
      }}>
        {messages.length === 0 && (
          <p style={{ color: "#888" }}>Start chatting...</p>
        )}
        {messages.map((msg, i) => (
          <div key={i} style={{ margin: "4px 0" }}>{msg}</div>
        ))}
      </div>
      <input
        style={{
          border: "none",
          borderTop: "1px solid #ccc",
          padding: "10px"
        }}
        placeholder="Type a message..."
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setMessages([...messages, (e.target as HTMLInputElement).value]);
            (e.target as HTMLInputElement).value = "";
          }
        }}
      />
    </div>
  );
};

export default Chatbot;