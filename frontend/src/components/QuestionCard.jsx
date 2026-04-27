// QuestionCard — displays question with MCQ options, timer, bookmark

import { useState } from "react";
import BookmarkButton from "./BookmarkButton";

const QuestionCard = ({
  question,
  index,
  total,
  sessionId,
  selectedOption,
  onSelectOption,
  showAnswer = false,
}) => {
  const optionLabels = ["A", "B", "C", "D"];

  return (
    <div className="card animate-fade-in" style={{ padding: "28px", marginBottom: "20px" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span className="badge badge-primary">
            Q{index + 1} / {total}
          </span>
          {question.difficulty && (
            <span
              className={`badge ${
                question.difficulty === "easy"
                  ? "badge-success"
                  : question.difficulty === "hard"
                  ? "badge-danger"
                  : "badge-warning"
              }`}
            >
              {question.difficulty}
            </span>
          )}
        </div>
        <BookmarkButton
          questionId={question._id}
          sessionId={sessionId}
          initialBookmarked={question.isPinned}
        />
      </div>

      {/* Question Text */}
      <h3
        style={{
          fontSize: "17px",
          fontWeight: 600,
          lineHeight: 1.6,
          marginBottom: "20px",
          color: "var(--color-text)",
        }}
      >
        {question.question}
      </h3>

      {/* MCQ Options */}
      {question.options && question.options.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {question.options.map((option, optIdx) => {
            const isSelected = selectedOption === optIdx;
            const isCorrect = showAnswer && optIdx === question.correctOption;
            const isWrong = showAnswer && isSelected && optIdx !== question.correctOption;

            let borderColor = "var(--color-border)";
            let bgColor = "transparent";

            if (showAnswer) {
              if (isCorrect) {
                borderColor = "var(--color-success)";
                bgColor = "var(--color-success-light)";
              } else if (isWrong) {
                borderColor = "var(--color-danger)";
                bgColor = "var(--color-danger-light)";
              }
            } else if (isSelected) {
              borderColor = "var(--color-primary)";
              bgColor = "var(--color-primary-light)";
            }

            return (
              <button
                key={optIdx}
                onClick={() => !showAnswer && onSelectOption?.(optIdx)}
                disabled={showAnswer}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "14px 18px",
                  borderRadius: "var(--radius-sm)",
                  border: `2px solid ${borderColor}`,
                  background: bgColor,
                  cursor: showAnswer ? "default" : "pointer",
                  transition: "all 0.2s ease",
                  textAlign: "left",
                  fontFamily: "var(--font-sans)",
                  fontSize: "14px",
                  color: "var(--color-text)",
                  width: "100%",
                }}
              >
                <span
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "13px",
                    fontWeight: 700,
                    flexShrink: 0,
                    background: isSelected || isCorrect
                      ? isCorrect
                        ? "var(--color-success)"
                        : isWrong
                        ? "var(--color-danger)"
                        : "var(--color-primary)"
                      : "var(--color-bg)",
                    color: isSelected || isCorrect ? "#fff" : "var(--color-text-secondary)",
                    border: `1px solid ${borderColor}`,
                  }}
                >
                  {optionLabels[optIdx]}
                </span>
                <span style={{ flex: 1 }}>{option.replace(/^[A-D]\)\s*/, "")}</span>
                {showAnswer && isCorrect && <span>✅</span>}
                {showAnswer && isWrong && <span>❌</span>}
              </button>
            );
          })}
        </div>
      )}

      {/* Answer explanation (shown after submission) */}
      {showAnswer && question.answer && (
        <div
          style={{
            marginTop: "20px",
            padding: "16px",
            background: "var(--color-bg)",
            borderRadius: "var(--radius-sm)",
            borderLeft: "4px solid var(--color-primary)",
            fontSize: "14px",
            lineHeight: 1.7,
            color: "var(--color-text-secondary)",
          }}
        >
          <strong style={{ color: "var(--color-text)" }}>💡 Explanation:</strong>
          <p style={{ marginTop: "8px", whiteSpace: "pre-wrap" }}>{question.answer}</p>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
