// Landing Page — premium design with gradient hero, features, and CTA

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const features = [
  { icon: "🧠", title: "AI-Powered Questions", desc: "Gemini AI generates targeted MCQ questions based on your role, experience, and difficulty level." },
  { icon: "⏱️", title: "Timed Challenges", desc: "2-minute countdown per question. Train under pressure to ace real interviews." },
  { icon: "📊", title: "Progress Analytics", desc: "Track your scores over time with interactive charts and performance insights." },
  { icon: "🏆", title: "Leaderboard", desc: "Compete with others. See where you rank globally or by specific tech track." },
  { icon: "⭐", title: "Bookmark & Review", desc: "Save tricky questions and revisit them anytime for focused revision." },
  { icon: "🎯", title: "Difficulty Levels", desc: "Easy, Medium, or Hard — customize your prep to match your target role." },
];

const tracks = [
  { label: "MERN Stack", emoji: "⚛️" },
  { label: "DSA", emoji: "🔢" },
  { label: "Java", emoji: "☕" },
  { label: "Python", emoji: "🐍" },
  { label: "AI / ML", emoji: "🤖" },
  { label: "System Design", emoji: "🏗️" },
];

const LandingPage = () => {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--gradient-hero)",
          position: "relative",
          overflow: "hidden",
          paddingTop: "64px",
        }}
      >
        {/* Animated gradient orbs */}
        <div style={{
          position: "absolute", width: "600px", height: "600px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
          top: "-200px", right: "-100px", animation: "pulse 4s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", width: "400px", height: "400px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
          bottom: "-100px", left: "-50px", animation: "pulse 5s ease-in-out infinite",
        }} />

        <div className="container" style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
          <div className="animate-fade-in">
            <span
              style={{
                display: "inline-block",
                padding: "8px 20px",
                borderRadius: "var(--radius-full)",
                background: "rgba(99, 102, 241, 0.15)",
                color: "#a5b4fc",
                fontSize: "14px",
                fontWeight: 600,
                marginBottom: "24px",
                border: "1px solid rgba(99, 102, 241, 0.25)",
              }}
            >
              🌙 Night Coding Marathon
            </span>
          </div>

          <h1
            className="animate-slide-up"
            style={{
              fontSize: "clamp(32px, 6vw, 64px)",
              fontWeight: 900,
              color: "#ffffff",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              maxWidth: "800px",
              margin: "0 auto 24px",
            }}
          >
            Ace Your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #818cf8, #c084fc, #fb7185)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Tech Interview
            </span>{" "}
            with AI
          </h1>

          <p
            className="animate-slide-up"
            style={{
              fontSize: "18px",
              color: "#94a3b8",
              maxWidth: "560px",
              margin: "0 auto 40px",
              lineHeight: 1.7,
              animationDelay: "0.1s",
            }}
          >
            AI-generated questions, timed quizzes, progress tracking, and
            leaderboards. Your complete interview prep platform.
          </p>

          <div
            className="animate-slide-up"
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
              animationDelay: "0.2s",
            }}
          >
            <Link
              to="/signup"
              className="btn btn-primary btn-lg"
              style={{
                padding: "16px 36px",
                fontSize: "16px",
                boxShadow: "0 0 30px rgba(99, 102, 241, 0.3)",
              }}
            >
              Start Practicing Free →
            </Link>
            <Link to="/leaderboard" className="btn btn-lg" style={{
              background: "rgba(255,255,255,0.08)",
              color: "#e2e8f0",
              border: "1px solid rgba(255,255,255,0.12)",
            }}>
              View Leaderboard
            </Link>
          </div>

          {/* Track pills */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: "48px",
            }}
          >
            {tracks.map((t) => (
              <span
                key={t.label}
                style={{
                  padding: "6px 16px",
                  borderRadius: "var(--radius-full)",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#cbd5e1",
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                {t.emoji} {t.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        className="container"
        style={{ padding: "80px 24px" }}
      >
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2
            style={{
              fontSize: "32px",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              marginBottom: "12px",
            }}
          >
            Everything you need to{" "}
            <span style={{ color: "var(--color-primary)" }}>prepare</span>
          </h2>
          <p style={{ color: "var(--color-text-secondary)", maxWidth: "500px", margin: "0 auto" }}>
            A complete interview prep toolkit powered by AI and designed for developers.
          </p>
        </div>

        <div className="grid-3 stagger">
          {features.map((f, i) => (
            <div
              key={i}
              className="card animate-fade-in"
              style={{
                padding: "28px",
                opacity: 0,
                animationDelay: `${i * 100}ms`,
                animationFillMode: "forwards",
              }}
            >
              <div style={{ fontSize: "32px", marginBottom: "16px" }}>{f.icon}</div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, marginBottom: "8px" }}>
                {f.title}
              </h3>
              <p style={{ fontSize: "14px", color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "80px 24px",
          textAlign: "center",
          background: "var(--color-bg-alt)",
        }}
      >
        <h2 style={{ fontSize: "28px", fontWeight: 800, marginBottom: "12px" }}>
          Ready to crush your next interview?
        </h2>
        <p style={{ color: "var(--color-text-secondary)", marginBottom: "32px" }}>
          Join the marathon. Start coding. Get hired.
        </p>
        <Link to="/signup" className="btn btn-primary btn-lg">
          Get Started — It's Free →
        </Link>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "32px 24px",
          textAlign: "center",
          borderTop: "1px solid var(--color-border)",
          fontSize: "13px",
          color: "var(--color-text-muted)",
        }}
      >
        <p>🌙 Night Coding Marathon — Built with passion for developers.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
