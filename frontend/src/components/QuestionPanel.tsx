import { sampleQuestions } from "../data/sampleQuestions";
import Tooltip from "./Tooltip";

interface Props {
  onSelect: (q: string) => void;
}

const QuestionPanel = ({ onSelect }: Props) => {
  return (
    <div style={{ marginBottom: 20 }}>
      <h3>Try asking:</h3>

      {sampleQuestions.map((group) => (
        <div key={group.title} style={{ marginBottom: 12 }}>
          <strong>
            {group.title}
            {group.tooltip && <Tooltip text={group.tooltip} />}
          </strong>

          <div style={{ marginTop: 6 }}>
            {group.questions.map((q) => (
              <button
                key={q}
                onClick={() => onSelect(q)}   // 🔥 AUTO-SEND
                style={{
                  margin: "4px",
                  padding: "6px 10px",
                  borderRadius: 12,
                  border: "1px solid #ddd",
                  background: "#f9f9f9",
                  cursor: "pointer"
                }}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuestionPanel;
