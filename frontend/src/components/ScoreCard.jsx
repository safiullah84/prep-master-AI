// ScoreCard — animated score display with color coding

const ScoreCard = ({ correct, total, percentage, timeTaken }) => {
  const getGrade = () => {
    if (percentage >= 90) return { label: "Excellent! 🏆", color: "#10b981" };
    if (percentage >= 70) return { label: "Great Job! 🎉", color: "#6366f1" };
    if (percentage >= 50) return { label: "Good Effort! 💪", color: "#f59e0b" };
    return { label: "Keep Practicing! 📚", color: "#ef4444" };
  };

  const grade = getGrade();
  const minutes = Math.floor((timeTaken || 0) / 60);
  const seconds = (timeTaken || 0) % 60;

  return (
    <div
      className="card animate-fade-in"
      style={{
        padding: "40px",
        textAlign: "center",
        borderTop: `4px solid ${grade.color}`,
      }}
    >
      {/* Score Circle */}
      <div
        style={{
          position: "relative",
          width: "140px",
          height: "140px",
          margin: "0 auto 24px",
        }}
      >
        <svg width="140" height="140" viewBox="0 0 140 140">
          <circle
            cx="70" cy="70" r="60"
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="8"
          />
          <circle
            cx="70" cy="70" r="60"
            fill="none"
            stroke={grade.color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 60}`}
            strokeDashoffset={`${2 * Math.PI * 60 * (1 - (percentage || 0) / 100)}`}
            transform="rotate(-90 70 70)"
            style={{
              transition: "stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: "36px",
              fontWeight: 800,
              color: grade.color,
              lineHeight: 1,
            }}
          >
            {percentage || 0}%
          </div>
          <div style={{ fontSize: "12px", color: "var(--color-text-muted)", marginTop: "4px" }}>
            Score
          </div>
        </div>
      </div>

      {/* Grade */}
      <div
        style={{
          fontSize: "22px",
          fontWeight: 700,
          marginBottom: "24px",
          color: grade.color,
        }}
      >
        {grade.label}
      </div>

      {/* Stats */}
      <div style={{ display: "flex", justifyContent: "center", gap: "32px", flexWrap: "wrap" }}>
        <div>
          <div style={{ fontSize: "24px", fontWeight: 700, color: "var(--color-success)" }}>
            {correct}
          </div>
          <div style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>Correct</div>
        </div>
        <div>
          <div style={{ fontSize: "24px", fontWeight: 700, color: "var(--color-danger)" }}>
            {total - correct}
          </div>
          <div style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>Wrong</div>
        </div>
        <div>
          <div style={{ fontSize: "24px", fontWeight: 700, color: "var(--color-text)" }}>
            {total}
          </div>
          <div style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>Total</div>
        </div>
        {timeTaken > 0 && (
          <div>
            <div style={{ fontSize: "24px", fontWeight: 700, color: "var(--color-accent)" }}>
              {minutes}:{seconds.toString().padStart(2, "0")}
            </div>
            <div style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>Time</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScoreCard;
