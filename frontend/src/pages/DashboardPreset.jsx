// Dashboard — session creation with presets, difficulty, custom topics

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import DifficultySelector from "../components/DifficultySelector";
import TopicInput from "../components/TopicInput";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import toast from "react-hot-toast";

const PRESETS = [
  { label: "⚛️ MERN Stack", role: "MERN Full Stack Developer", topicsToFocus: "React, Node.js, Express, MongoDB", experience: "2" },
  { label: "🔢 DSA", role: "Software Engineer (DSA)", topicsToFocus: "Arrays, Trees, Graphs, DP, Sorting", experience: "2" },
  { label: "☕ Java", role: "Java Developer", topicsToFocus: "OOP, Collections, Spring Boot, JVM", experience: "2" },
  { label: "🐍 Python", role: "Python Developer", topicsToFocus: "Django, Flask, Data Structures, Algorithms", experience: "2" },
  { label: "🤖 AI / ML", role: "AI/ML Engineer", topicsToFocus: "Machine Learning, Neural Networks, NLP, Python", experience: "2" },
  { label: "🏗️ System Design", role: "Senior Software Engineer", topicsToFocus: "System Design, Scalability, Databases, Caching", experience: "5" },
];

const DashboardPreset = () => {
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [difficulty, setDifficulty] = useState("medium");
  const [customTopic, setCustomTopic] = useState("");
  const [scores, setScores] = useState([]);

  useEffect(() => {
    fetchSessions();
    fetchScores();
  }, []);

  const fetchSessions = async () => {
    try {
      const res = await axiosInstance.get(API_PATHS.SESSION.GET_ALL);
      setSessions(res.data.data || []);
    } catch {
      toast.error("Failed to load sessions");
    } finally {
      setLoading(false);
    }
  };

  const fetchScores = async () => {
    try {
      const res = await axiosInstance.get(API_PATHS.SCORE.HISTORY);
      setScores(res.data.data || []);
    } catch {}
  };

  const createSession = async (preset) => {
    setCreating(true);
    try {
      const res = await axiosInstance.post(API_PATHS.SESSION.CREATE, {
        role: preset.role,
        experience: preset.experience,
        topicsToFocus: customTopic || preset.topicsToFocus,
        difficulty,
        customTopic,
      });
      if (res.data.success) {
        toast.success("Session created!");
        navigate(`/interview/${res.data.data._id}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create session");
    } finally {
      setCreating(false);
    }
  };

  const totalQuestions = sessions.reduce((sum, s) => sum + (s.questions?.length || 0), 0);
  const avgScore = scores.length > 0 ? Math.round(scores.reduce((sum, s) => sum + s.percentage, 0) / scores.length) : 0;

  return (
    <div>
      <Navbar />
      <div className="page container" style={{ paddingBottom: "60px" }}>
        {/* Header */}
        <div className="page-header animate-fade-in">
          <h1 className="page-title">Interview Workspace</h1>
          <p className="page-subtitle">Choose your track, set difficulty, and start practicing.</p>
        </div>

        {/* Stats */}
        <div className="grid-4 stagger" style={{ marginBottom: "32px" }}>
          {[
            { label: "Sessions", value: sessions.length, icon: "📋" },
            { label: "Questions", value: totalQuestions, icon: "❓" },
            { label: "Avg Score", value: `${avgScore}%`, icon: "📊" },
            { label: "Completed", value: scores.length, icon: "✅" },
          ].map((s, i) => (
            <div key={i} className="card stat-card animate-fade-in" style={{ opacity: 0, animationDelay: `${i * 80}ms`, animationFillMode: "forwards" }}>
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>{s.icon}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Difficulty & Topic */}
        <div className="card animate-fade-in" style={{ padding: "24px", marginBottom: "24px" }}>
          <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "16px" }}>⚙️ Configure your session</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: "8px", display: "block" }}>Difficulty Level</label>
              <DifficultySelector value={difficulty} onChange={setDifficulty} />
            </div>
            <div>
              <label style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: "8px", display: "block" }}>Custom Topics (optional)</label>
              <TopicInput value={customTopic} onChange={setCustomTopic} />
            </div>
          </div>
        </div>

        {/* Presets */}
        <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>🎯 Pick a Track</h3>
        <div className="grid-3 stagger" style={{ marginBottom: "32px" }}>
          {PRESETS.map((preset, i) => (
            <button
              key={i}
              onClick={() => createSession(preset)}
              disabled={creating}
              className="card animate-fade-in"
              style={{
                padding: "24px",
                cursor: creating ? "wait" : "pointer",
                textAlign: "left",
                border: "1px solid var(--color-border)",
                background: "var(--color-surface)",
                fontFamily: "var(--font-sans)",
                opacity: 0,
                animationDelay: `${i * 80}ms`,
                animationFillMode: "forwards",
                width: "100%",
              }}
            >
              <div style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>{preset.label}</div>
              <div style={{ fontSize: "13px", color: "var(--color-text-secondary)", marginBottom: "4px" }}>{preset.role}</div>
              <div style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>{preset.topicsToFocus}</div>
            </button>
          ))}
        </div>

        {/* Recent Sessions */}
        <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>📋 Recent Sessions</h3>
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton" style={{ height: "80px" }} />
            ))}
          </div>
        ) : sessions.length === 0 ? (
          <div className="card" style={{ padding: "40px", textAlign: "center" }}>
            <p style={{ fontSize: "40px", marginBottom: "12px" }}>📚</p>
            <p style={{ color: "var(--color-text-secondary)" }}>No sessions yet. Pick a track above to start!</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {sessions.slice(0, 10).map((s) => (
              <div
                key={s._id}
                className="card"
                onClick={() => navigate(`/interview/${s._id}`)}
                style={{
                  padding: "16px 20px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: "15px" }}>{s.role}</div>
                  <div style={{ fontSize: "13px", color: "var(--color-text-muted)", marginTop: "2px" }}>
                    {s.topicsToFocus} · {s.questions?.length || 0} questions
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  {s.score?.percentage > 0 && (
                    <span className="badge badge-success">{s.score.percentage}%</span>
                  )}
                  {s.difficulty && (
                    <span className={`badge ${s.difficulty === "easy" ? "badge-success" : s.difficulty === "hard" ? "badge-danger" : "badge-warning"}`}>
                      {s.difficulty}
                    </span>
                  )}
                  <span style={{ color: "var(--color-text-muted)", fontSize: "18px" }}>→</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPreset;
