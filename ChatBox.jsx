import React, { useState } from "react";
import axios from "axios";

export default function ChatBox() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const sendMessage = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/chat", { message });
      setReply(res.data.reply);
    } catch (err) {
      setReply("⚠️ Error connecting to server");
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>💬 Chat with AI</h3>
      <textarea
        rows="3"
        style={{ width: "100%", padding: "10px" }}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button style={{ marginTop: "10px" }} onClick={sendMessage}>
        Send
      </button>
      <p><b>AI:</b> {reply}</p>
    </div>
  );
}
