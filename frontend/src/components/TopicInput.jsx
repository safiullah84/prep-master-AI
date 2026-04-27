// TopicInput — text input with preset topic chips, visible in both themes

import { useState } from "react";

const PRESET_TOPICS = [
  "React", "Node.js", "MongoDB", "Express", "Redux",
  "System Design", "DSA", "JavaScript", "TypeScript",
  "REST API", "GraphQL", "CSS", "HTML", "Python", "Java",
];

const TopicInput = ({ value = "", onChange, placeholder = "e.g., Redux, System Design" }) => {
  const [inputValue, setInputValue] = useState(value);

  const handleChipClick = (topic) => {
    const current = inputValue.split(",").map((t) => t.trim()).filter(Boolean);
    let updated;
    if (current.includes(topic)) {
      updated = current.filter((t) => t !== topic);
    } else {
      updated = [...current, topic];
    }
    const newValue = updated.join(", ");
    setInputValue(newValue);
    onChange?.(newValue);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    onChange?.(e.target.value);
  };

  const selectedTopics = inputValue.split(",").map((t) => t.trim()).filter(Boolean);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <input
        type="text"
        className="input"
        value={inputValue}
        onChange={handleInputChange}
        placeholder={placeholder}
      />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {PRESET_TOPICS.map((topic) => {
          const active = selectedTopics.includes(topic);
          return (
            <button
              key={topic}
              type="button"
              onClick={() => handleChipClick(topic)}
              style={{
                padding: "6px 14px",
                borderRadius: "var(--radius-full)",
                border: `1.5px solid ${active ? "var(--color-primary)" : "var(--color-border)"}`,
                background: active ? "var(--color-primary-light)" : "var(--color-surface)",
                color: active ? "var(--color-primary)" : "var(--color-text-secondary)",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.15s ease",
                fontFamily: "var(--font-sans)",
              }}
            >
              {topic}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TopicInput;
