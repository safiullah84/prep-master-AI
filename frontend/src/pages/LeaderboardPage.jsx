// LeaderboardPage — ranked table with track filtering

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

const TRACKS = ["All", "MERN", "DSA", "Java", "Python", "AI", "System Design"];

const LeaderboardPage = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTrack, setSelectedTrack] = useState("All");

  useEffect(() => {
    fetchLeaderboard();
  }, [selectedTrack]);

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const url = selectedTrack === "All"
        ? API_PATHS.LEADERBOARD.GLOBAL
        : API_PATHS.LEADERBOARD.BY_TRACK(selectedTrack);
      const res = await axiosInstance.get(url);
      setEntries(res.data.data || []);
    } catch {} finally {
      setLoading(false);
    }
  };

  const getMedal = (rank) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return `#${rank}`;
  };

  return (
    <div>
      <Navbar />
      <div className="page container" style={{ maxWidth: "900px", paddingBottom: "60px" }}>
        <div className="page-header animate-fade-in">
          <h1 className="page-title">🏆 Leaderboard</h1>
          <p className="page-subtitle">See how you stack up against other devs.</p>
        </div>

        {/* Track filter */}
        <div style={{ display: "flex", gap: "6px", marginBottom: "24px", flexWrap: "wrap", overflowX: "auto" }}>
          {TRACKS.map((track) => (
            <button
              key={track}
              onClick={() => setSelectedTrack(track)}
              style={{
                padding: "8px 18px",
                borderRadius: "var(--radius-full)",
                border: `1.5px solid ${selectedTrack === track ? "var(--color-primary)" : "var(--color-border)"}`,
                background: selectedTrack === track ? "var(--color-primary-light)" : "transparent",
                color: selectedTrack === track ? "var(--color-primary)" : "var(--color-text-secondary)",
                fontWeight: 600,
                fontSize: "13px",
                cursor: "pointer",
                fontFamily: "var(--font-sans)",
                transition: "all 0.15s ease",
                whiteSpace: "nowrap",
              }}
            >
              {track}
            </button>
          ))}
        </div>

        {/* Table */}
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="skeleton" style={{ height: "60px" }} />
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div className="card" style={{ padding: "60px", textAlign: "center" }}>
            <p style={{ fontSize: "48px", marginBottom: "12px" }}>🏆</p>
            <p style={{ color: "var(--color-text-secondary)" }}>No scores yet. Be the first!</p>
          </div>
        ) : (
          <div className="card" style={{ overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                  {["Rank", "Player", "Best", "Avg", "Quizzes"].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: "14px 16px",
                        textAlign: "left",
                        fontSize: "12px",
                        fontWeight: 700,
                        color: "var(--color-text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr
                    key={entry.userId}
                    style={{
                      borderBottom: "1px solid var(--color-border-light)",
                      transition: "background 0.15s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-surface-hover)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <td style={{ padding: "14px 16px", fontSize: "18px", fontWeight: 700 }}>
                      {getMedal(entry.rank)}
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "50%",
                            background: "var(--gradient-primary)",
                            color: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "14px",
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          {entry.name[0]?.toUpperCase()}
                        </div>
                        <span style={{ fontWeight: 600, fontSize: "14px" }}>{entry.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span className="badge badge-success">{entry.bestPercentage}%</span>
                    </td>
                    <td style={{ padding: "14px 16px", color: "var(--color-text-secondary)", fontSize: "14px" }}>
                      {entry.avgPercentage}%
                    </td>
                    <td style={{ padding: "14px 16px", color: "var(--color-text-muted)", fontSize: "14px" }}>
                      {entry.totalSessions}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeaderboardPage;
