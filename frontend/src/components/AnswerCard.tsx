const AnswerCard = ({ result }: any) => (
  <div style={{ marginTop: 20, padding: 16, border: "1px solid #ddd" }}>
    <h3>Answer</h3>
    <p>{result.answer}</p>

    <details>
      <summary>Generated SQL</summary>
      <pre style={{ background: "#f4f4f4", padding: 10 }}>
        {result.sql}
      </pre>
    </details>

    <small>Rows returned: {result.rows}</small>
  </div>
);

export default AnswerCard;
