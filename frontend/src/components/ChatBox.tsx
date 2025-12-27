import { useState } from "react";
import QuestionPanel from "./QuestionPanel";
import SchemaHints from "./SchemaHints";
import ChatWindow from "./ChatWindow";

const ChatBox = () => {
  const [autoQuestion, setAutoQuestion] = useState<string | undefined>();

  return (
    <div style={{ maxWidth: 1000, margin: "auto", padding: 20 }}>
      <h2>Retail Insights Assistant</h2>

      <SchemaHints />

      <QuestionPanel onSelect={(q) => setAutoQuestion(q)} />

      <ChatWindow
        autoQuestion={autoQuestion}
        onAutoConsumed={() => setAutoQuestion(undefined)}
      />
    </div>
  );
};

export default ChatBox;
