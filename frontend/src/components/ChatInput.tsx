import { useState } from "react";

interface Props {
  onSend: (q: string) => void;
  disabled?: boolean;
}

const ChatInput = ({ onSend, disabled }: Props) => {
  const [value, setValue] = useState("");

  const send = () => {
    if (!value.trim()) return;
    onSend(value);
    setValue("");
  };

  return (
    <div style={{ display: "flex", gap: 8 }}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Ask a business question..."
        style={{ flex: 1, padding: 10 }}
        disabled={disabled}
        onKeyDown={(e) => e.key === "Enter" && send()}
      />
      <button onClick={send} disabled={disabled}>
        Send
      </button>
    </div>
  );
};

export default ChatInput;
