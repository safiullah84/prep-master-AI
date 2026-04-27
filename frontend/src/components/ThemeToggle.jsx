// ThemeToggle — Reliable dark/light toggle with clear visual feedback

import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleTheme();
      }}
      type="button"
      className="btn btn-icon btn-ghost"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        fontSize: "20px",
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
      }}
    >
      <span
        key={isDark ? "sun" : "moon"}
        style={{
          display: "inline-block",
          transition: "transform 0.3s ease, opacity 0.3s ease",
          transform: "rotate(0deg)",
        }}
      >
        {isDark ? "☀️" : "🌙"}
      </span>
    </button>
  );
};

export default ThemeToggle;
