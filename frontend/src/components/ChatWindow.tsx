import { useEffect, useRef, useState } from "react";
import { askQuestion } from "../api/client";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";

interface Message {
  role: "user" | "assistant";
  text: string;
  sql?: string;
}

interface Props {
  autoQuestion?: string;
  onAutoConsumed?: () => void;
}

const ChatWindow = ({ autoQuestion, onAutoConsumed }: Props) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "👋 Hi! Ask me anything about sales, revenue, categories, or trends."
    }
  ]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const sendQuestion = async (question: string) => {
    setMessages((m) => [...m, { role: "user", text: question }]);
    setLoading(true);

    try {
      const res = await askQuestion(question);
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: res.answer,
          sql: res.sql
        }
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", text: "⚠️ Error processing your request." }
      ]);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (autoQuestion) {
      sendQuestion(autoQuestion);
      onAutoConsumed?.();
    }

  }, [autoQuestion]);


  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: 12,
        height: 420,
        display: "flex",
        flexDirection: "column"
      }}
    >
      <div style={{ flex: 1, overflowY: "auto", marginBottom: 10 }}>
        {messages.map((m, i) => (
          <ChatMessage
            key={i}
            role={m.role}
            text={m.text}
            sql={m.sql}
          />
        ))}

        {loading && <TypingIndicator />}


        <div ref={bottomRef} />
      </div>

      <ChatInput onSend={sendQuestion} disabled={loading} />
    </div>
  );
};

export default ChatWindow;
