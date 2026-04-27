// ProgressDashboard — Chart.js visualizations of user performance

import { useState, useEffect } from "react";
import { Line, Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  ArcElement, BarElement, Title, Tooltip, Legend, Filler,
} from "chart.js";
import Navbar from "../components/Navbar";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import { useTheme } from "../context/ThemeContext";

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  ArcElement, BarElement, Title, Tooltip, Legend, Filler,
);

const ProgressDashboard = () => {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isDark } = useTheme();

  useEffect(() => {
    fetchScores();
  }, []);

  const fetchScores = async () => {
    try {
      const res = await axiosInstance.get(API_PATHS.SCORE.HISTORY);
      setScores(res.data.data || []);
    } catch {} finally {
      setLoading(false);
    }
  };

  const textColor = isDark ? "#94a3b8" : "#64748b";
  const gridColor = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";

  // Line chart — scores over time
  const lineData = {
    labels: scores.slice().reverse().map((s, i) => `Quiz ${i + 1}`),
    datasets: [{
      label: "Score %",
      data: scores.slice().reverse().map((s) => s.percentage),
      borderColor: "#6366f1",
      backgroundColor: "rgba(99, 102, 241, 0.1)",
      fill: true,
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: "#6366f1",
    }],
  };

  // Doughnut — overall correct vs incorrect
  const totalCorrect = scores.reduce((sum, s) => sum + s.correct, 0);
  const totalWrong = scores.reduce((sum, s) => sum + (s.total - s.correct), 0);
  const doughnutData = {
    labels: ["Correct", "Incorrect"],
    datasets: [{
      data: [totalCorrect, totalWrong],
      backgroundColor: ["#10b981", "#ef4444"],
      borderWidth: 0,
      hoverOffset: 8,
    }],
  };

  // Bar chart — performance by track
  const trackMap = {};
  scores.forEach((s) => {
    const track = s.track || s.session?.role || "Other";
    if (!trackMap[track]) trackMap[track] = { total: 0, sum: 0 };
    trackMap[track].total++;
    trackMap[track].sum += s.percentage;
  });
  const barData = {
    labels: Object.keys(trackMap),
    datasets: [{
      label: "Avg Score %",
      data: Object.values(trackMap).map((t) => Math.round(t.sum / t.total)),
      backgroundColor: ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"],
      borderRadius: 8,
    }],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: textColor } },
    },
    scales: {
      x: { ticks: { color: textColor }, grid: { color: gridColor } },
      y: { ticks: { color: textColor }, grid: { color: gridColor }, beginAtZero: true, max: 100 },
    },
  };

  // Stats
  const totalSessions = scores.length;
  const avgScore = totalSessions > 0 ? Math.round(scores.reduce((s, sc) => s + sc.percentage, 0) / totalSessions) : 0;
  const bestScore = totalSessions > 0 ? Math.max(...scores.map((s) => s.percentage)) : 0;

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="page container" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
          <div className="animate-pulse">Loading progress...</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="page container" style={{ paddingBottom: "60px" }}>
        <div className="page-header animate-fade-in">
          <h1 className="page-title">Progress Dashboard</h1>
          <p className="page-subtitle">Track your performance and improvement over time.</p>
        </div>

        {/* Stats */}
        <div className="grid-4 stagger" style={{ marginBottom: "32px" }}>
          {[
            { label: "Total Quizzes", value: totalSessions, icon: "📋" },
            { label: "Avg Score", value: `${avgScore}%`, icon: "📊" },
            { label: "Best Score", value: `${bestScore}%`, icon: "🏆" },
            { label: "Questions", value: totalCorrect + totalWrong, icon: "❓" },
          ].map((s, i) => (
            <div key={i} className="card stat-card animate-fade-in" style={{ opacity: 0, animationDelay: `${i * 80}ms`, animationFillMode: "forwards" }}>
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>{s.icon}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {totalSessions === 0 ? (
          <div className="card" style={{ padding: "60px", textAlign: "center" }}>
            <p style={{ fontSize: "48px", marginBottom: "12px" }}>📈</p>
            <p style={{ color: "var(--color-text-secondary)" }}>
              Complete your first quiz to see progress charts!
            </p>
          </div>
        ) : (
          <>
            {/* Charts */}
            <div className="grid-2" style={{ marginBottom: "24px" }}>
              <div className="card" style={{ padding: "24px" }}>
                <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "16px" }}>📈 Score Trend</h3>
                <Line data={lineData} options={chartOptions} />
              </div>
              <div className="card" style={{ padding: "24px" }}>
                <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "16px" }}>🎯 Accuracy</h3>
                <div style={{ maxWidth: "250px", margin: "0 auto" }}>
                  <Doughnut data={doughnutData} options={{ responsive: true, plugins: { legend: { labels: { color: textColor } } } }} />
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: "24px" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "16px" }}>📊 Performance by Track</h3>
              <Bar data={barData} options={chartOptions} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProgressDashboard;
