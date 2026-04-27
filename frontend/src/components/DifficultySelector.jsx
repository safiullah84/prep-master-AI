// DifficultySelector — Easy / Medium / Hard pill buttons with clear visibility

import { useTheme } from "../context/ThemeContext";

const DifficultySelector = ({ value = "medium", onChange }) => {
  const { isDark } = useTheme();

  const levels = [
    { key: "easy", label: "🟢 Easy", color: "#10b981", bg: "rgba(16, 185, 129, 0.15)", activeBg: "rgba(16, 185, 129, 0.25)" },
    { key: "medium", label: "🟡 Medium", color: "#f59e0b", bg: "rgba(245, 158, 11, 0.15)", activeBg: "rgba(245, 158, 11, 0.25)" },
    { key: "hard", label: "🔴 Hard", color: "#ef4444", bg: "rgba(239, 68, 68, 0.15)", activeBg: "rgba(239, 68, 68, 0.25)" },
  ];

  return (
    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
      {levels.map((level) => {
        const active = value === level.key;
        return (
          <button
            key={level.key}
            type="button"
            onClick={() => onChange?.(level.key)}
            style={{
              padding: "10px 22px",
              borderRadius: "var(--radius-full)",
              border: `2px solid ${active ? level.color : "var(--color-border)"}`,
              background: active ? level.activeBg : "var(--color-surface)",
              color: active ? level.color : "var(--color-text)",
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              fontSize: "14px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              transform: active ? "scale(1.05)" : "scale(1)",
              boxShadow: active ? `0 0 12px ${level.bg}` : "none",
            }}
          >
            {level.label}
          </button>
        );
      })}
    </div>
  );
};

export default DifficultySelector;
