import { useChat } from "@/modules/detail/hooks/useChat";
import { useState } from "react";

export const SimpleChat = () => {
  const { messages, loading, sendMessage } = useChat();
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;
    await sendMessage(input);
    setInput("");
  };

  return (
    <div style={{ width: "500px", border: "1px solid #ccc", padding: "10px" }}>
      {/* Messages */}
      <div
        style={{
          height: "300px",
          overflowY: "auto",
          marginBottom: "10px",
          border: "1px solid #eee",
          padding: "10px",
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              margin: "5px 0",
              textAlign: m.type === "user" ? "right" : "left",
            }}
          >
            <div
              style={{
                background:
                  m.type === "user"
                    ? "#007bff"
                    : m.type === "error"
                      ? "#dc3545"
                      : "#e9ecef",
                color: m.type === "user" ? "white" : "black",
                padding: "8px 12px",
                borderRadius: "5px",
                display: "inline-block",
                maxWidth: "80%",
              }}
            >
              {m.text}
            </div>
          </div>
        ))}
        {loading && <div style={{ color: "#666" }}>Thinking...</div>}
      </div>

      {/* Input */}
      <div style={{ display: "flex", gap: "5px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type message..."
          style={{ flex: 1, padding: "8px", border: "1px solid #ccc" }}
          disabled={loading}
        />
        <button
          onClick={handleSend}
          disabled={loading}
          style={{
            padding: "8px 15px",
            background: "#007bff",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: "4px",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};
