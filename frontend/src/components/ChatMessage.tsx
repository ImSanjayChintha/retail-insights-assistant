import { useState } from "react";

interface Props {
  role: "user" | "assistant";
  text: string;
  sql?: string;
}

const ChatMessage = ({ role, text, sql }: Props) => {
  const isUser = role === "user";
  const [showSql, setShowSql] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        marginBottom: 10
      }}
    >
      <div
        style={{
          maxWidth: "70%",
          padding: "10px 14px",
          borderRadius: 14,
          background: isUser ? "#DCF8C6" : "#F1F0F0",
          whiteSpace: "pre-wrap"
        }}
      >
        <div>{text}</div>

        {sql && (
          <div style={{ marginTop: 8 }}>
            <button
              onClick={() => setShowSql(!showSql)}
              style={{
                fontSize: 12,
                background: "none",
                border: "none",
                color: "#007bff",
                cursor: "pointer",
                padding: 0
              }}
            >
              {showSql ? "Hide SQL" : "View SQL"}
            </button>

            {showSql && (
              <pre
                style={{
                  background: "#fff",
                  padding: 8,
                  marginTop: 6,
                  fontSize: 12,
                  overflowX: "auto"
                }}
              >
                {sql}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
