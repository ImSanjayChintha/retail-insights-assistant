const TypingIndicator = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-start",
        marginBottom: 10
      }}
    >
      <div
        style={{
          padding: "10px 14px",
          borderRadius: 14,
          background: "#F1F0F0",
          fontStyle: "italic",
          fontSize: 14
        }}
      >
        🤖 Assistant is typing…
      </div>
    </div>
  );
};

export default TypingIndicator;
