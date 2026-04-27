// Timer — countdown timer per question with visual progress

import { useState, useEffect, useRef } from "react";

const Timer = ({ duration = 120, onTimeUp, isActive = true, onTick }) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const intervalRef = useRef(null);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (!isActive) {
      clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          onTimeUp?.();
          return 0;
        }
        const next = prev - 1;
        onTick?.(next);
        return next;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isActive, onTimeUp, onTick]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = (timeLeft / duration) * 100;

  const getColor = () => {
    if (progress > 50) return "var(--color-success)";
    if (progress > 25) return "var(--color-warning)";
    return "var(--color-danger)";
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      {/* Circular progress */}
      <div style={{ position: "relative", width: "48px", height: "48px" }}>
        <svg width="48" height="48" viewBox="0 0 48 48">
          <circle
            cx="24" cy="24" r="20"
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="3"
          />
          <circle
            cx="24" cy="24" r="20"
            fill="none"
            stroke={getColor()}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 20}`}
            strokeDashoffset={`${2 * Math.PI * 20 * (1 - progress / 100)}`}
            transform="rotate(-90 24 24)"
            style={{ transition: "stroke-dashoffset 1s linear, stroke 0.3s ease" }}
          />
        </svg>
        <span
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: "11px",
            fontWeight: "700",
            fontFamily: "var(--font-mono)",
            color: getColor(),
          }}
        >
          {minutes}:{seconds.toString().padStart(2, "0")}
        </span>
      </div>

      {/* Text display */}
      <div style={{ fontSize: "13px", color: "var(--color-text-secondary)" }}>
        {timeLeft === 0 ? (
          <span style={{ color: "var(--color-danger)", fontWeight: 600 }}>Time's up!</span>
        ) : timeLeft <= 30 ? (
          <span style={{ color: "var(--color-danger)", fontWeight: 600, animation: "pulse 1s infinite" }}>
            Hurry up!
          </span>
        ) : null}
      </div>
    </div>
  );
};

export default Timer;
