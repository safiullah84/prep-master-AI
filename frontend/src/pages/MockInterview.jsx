// MockInterview — Future feature placeholder

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const MockInterview = () => {
  return (
    <div>
      <Navbar />
      <div
        className="page container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "70vh",
        }}
      >
        <div className="card animate-fade-in" style={{ padding: "60px 40px", textAlign: "center", maxWidth: "500px" }}>
          <div style={{ fontSize: "64px", marginBottom: "20px" }}>🎙️</div>
          <h1 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "12px" }}>
            Mock Interview Mode
          </h1>
          <p style={{ color: "var(--color-text-secondary)", marginBottom: "8px", lineHeight: 1.7 }}>
            AI-powered mock interviews with voice answers and real-time evaluation.
          </p>
          <span className="badge badge-warning" style={{ marginBottom: "24px", display: "inline-block" }}>
            Coming Soon
          </span>
          <p style={{ fontSize: "13px", color: "var(--color-text-muted)", marginBottom: "24px" }}>
            Features planned: Voice Answer (Web Speech API), AI evaluation, behavioral questions, and detailed feedback reports.
          </p>
          <Link to="/dashboard" className="btn btn-primary">
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MockInterview;
