// ResultPage — shows quiz results with per-question breakdown

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import ScoreCard from "../components/ScoreCard";
import QuestionCard from "../components/QuestionCard";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import toast from "react-hot-toast";

const ResultPage = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [scoreData, setScoreData] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResults();
  }, [sessionId]);

  const fetchResults = async () => {
    try {
      const res = await axiosInstance.get(API_PATHS.SCORE.SESSION(sessionId));
      if (res.data.success) {
        setScoreData(res.data.data.score);
        setQuestions(res.data.data.questions || []);
      }
    } catch {
      toast.error("Failed to load results");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="page container" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
          <div className="animate-pulse">Loading results...</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="page container" style={{ maxWidth: "800px", paddingBottom: "60px" }}>
        <div className="page-header animate-fade-in">
          <h1 className="page-title">Quiz Results</h1>
          <p className="page-subtitle">
            {scoreData?.track || "Interview"} — {scoreData?.difficulty || "medium"} difficulty
          </p>
        </div>

        {/* Score Card */}
        {scoreData && (
          <ScoreCard
            correct={scoreData.correct}
            total={scoreData.total}
            percentage={scoreData.percentage}
            timeTaken={scoreData.timeTaken}
          />
        )}

        {/* Actions */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            margin: "32px 0",
            flexWrap: "wrap",
          }}
        >
          <button onClick={() => navigate("/dashboard")} className="btn btn-primary">
            ← Back to Dashboard
          </button>
          <button onClick={() => navigate("/progress")} className="btn btn-secondary">
            📊 View Progress
          </button>
          <button onClick={() => navigate("/leaderboard")} className="btn btn-secondary">
            🏆 Leaderboard
          </button>
        </div>

        {/* Question Breakdown */}
        {questions.length > 0 && (
          <div>
            <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px" }}>📝 Question Breakdown</h2>
            {questions.map((q, i) => (
              <QuestionCard
                key={q._id}
                question={q}
                index={i}
                total={questions.length}
                sessionId={sessionId}
                selectedOption={q.options?.findIndex((_, idx) => {
                  if (q.userAnswer) {
                    return q.options[idx] === q.userAnswer || idx === q.correctOption;
                  }
                  return false;
                })}
                showAnswer={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultPage;
