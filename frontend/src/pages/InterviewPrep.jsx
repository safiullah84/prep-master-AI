// InterviewPrep — Full quiz flow with timer, MCQ, bookmarks, and score submission

import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Timer from "../components/Timer";
import QuestionCard from "../components/QuestionCard";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import toast from "react-hot-toast";

const InterviewPrep = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [totalTime, setTotalTime] = useState(0);
  const [timerKey, setTimerKey] = useState(0);

  useEffect(() => {
    fetchSession();
  }, [id]);

  const fetchSession = async () => {
    try {
      const res = await axiosInstance.get(`${API_PATHS.SESSION.GET_ONE}/${id}`);
      const data = res.data.data;
      setSession(data);
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
        setQuizStarted(true);
      }
    } catch (err) {
      toast.error("Failed to load session");
    } finally {
      setLoading(false);
    }
  };

  const generateQuestions = async () => {
    setGenerating(true);
    try {
      const res = await axiosInstance.post(API_PATHS.AI.GENERATE_QUESTIONS, {
        sessionId: id,
        difficulty: session?.difficulty,
        customTopic: session?.customTopic,
      });
      if (res.data.success) {
        setQuestions(res.data.data);
        setQuizStarted(true);
        toast.success("Questions generated!");
      }
    } catch (err) {
      toast.error("Failed to generate questions");
    } finally {
      setGenerating(false);
    }
  };

  const handleSelectOption = (optionIdx) => {
    const q = questions[currentIdx];
    setAnswers((prev) => ({
      ...prev,
      [q._id]: { questionId: q._id, selectedOption: optionIdx, userAnswer: q.options?.[optionIdx] || "" },
    }));
  };

  const handleTimeUp = useCallback(() => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setTimerKey((prev) => prev + 1);
    }
  }, [currentIdx, questions.length]);

  const nextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setTimerKey((prev) => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
      setTimerKey((prev) => prev + 1);
    }
  };

  const submitQuiz = async () => {
    const unanswered = questions.filter((q) => !answers[q._id]);
    if (unanswered.length > 0) {
      const confirm = window.confirm(`You have ${unanswered.length} unanswered question(s). Submit anyway?`);
      if (!confirm) return;
    }

    setSubmitting(true);
    try {
      const answerArray = questions.map((q) => ({
        questionId: q._id,
        selectedOption: answers[q._id]?.selectedOption ?? -1,
        userAnswer: answers[q._id]?.userAnswer || "",
      }));

      const res = await axiosInstance.post(API_PATHS.SCORE.SUBMIT, {
        sessionId: id,
        answers: answerArray,
        timeTaken: totalTime,
      });

      if (res.data.success) {
        toast.success("Quiz submitted!");
        navigate(`/results/${id}`);
      }
    } catch (err) {
      toast.error("Failed to submit quiz");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="page container" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
          <div className="animate-pulse" style={{ fontSize: "18px", color: "var(--color-text-muted)" }}>Loading session...</div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;

  return (
    <div>
      <Navbar />
      <div className="page container" style={{ maxWidth: "800px", paddingBottom: "60px" }}>
        {/* Session Info */}
        <div className="animate-fade-in" style={{ marginBottom: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <h1 style={{ fontSize: "22px", fontWeight: 800 }}>{session?.role || "Interview"}</h1>
              <p style={{ fontSize: "13px", color: "var(--color-text-muted)" }}>
                {session?.topicsToFocus} · {session?.difficulty || "medium"}
              </p>
            </div>
            {session?.difficulty && (
              <span className={`badge ${session.difficulty === "easy" ? "badge-success" : session.difficulty === "hard" ? "badge-danger" : "badge-warning"}`}>
                {session.difficulty}
              </span>
            )}
          </div>
        </div>

        {/* No questions yet — generate */}
        {!quizStarted && (
          <div className="card animate-fade-in" style={{ padding: "60px 40px", textAlign: "center" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🧠</div>
            <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>Ready to start?</h2>
            <p style={{ color: "var(--color-text-secondary)", marginBottom: "24px", maxWidth: "400px", margin: "0 auto 24px" }}>
              AI will generate 10 MCQ questions based on your selected track and difficulty.
            </p>
            <button onClick={generateQuestions} className="btn btn-primary btn-lg" disabled={generating}>
              {generating ? "⏳ Generating..." : "🚀 Generate Questions"}
            </button>
          </div>
        )}

        {/* Quiz in progress */}
        {quizStarted && currentQuestion && (
          <>
            {/* Progress bar */}
            <div style={{ marginBottom: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-text-secondary)" }}>
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span style={{ fontSize: "13px", color: "var(--color-text-muted)" }}>
                  {answeredCount}/{questions.length} answered
                </span>
              </div>
              <div style={{ height: "6px", background: "var(--color-border)", borderRadius: "3px", overflow: "hidden" }}>
                <div
                  style={{
                    height: "100%",
                    width: `${((currentIdx + 1) / questions.length) * 100}%`,
                    background: "var(--gradient-primary)",
                    borderRadius: "3px",
                    transition: "width 0.3s ease",
                  }}
                />
              </div>
            </div>

            {/* Timer */}
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "16px" }}>
              <Timer
                key={timerKey}
                duration={120}
                onTimeUp={handleTimeUp}
                isActive={true}
                onTick={() => setTotalTime((prev) => prev + 1)}
              />
            </div>

            {/* Question */}
            <QuestionCard
              question={currentQuestion}
              index={currentIdx}
              total={questions.length}
              sessionId={id}
              selectedOption={answers[currentQuestion._id]?.selectedOption}
              onSelectOption={handleSelectOption}
              showAnswer={false}
            />

            {/* Navigation */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px", gap: "12px", flexWrap: "wrap" }}>
              <button onClick={prevQuestion} className="btn btn-secondary" disabled={currentIdx === 0}>
                ← Previous
              </button>

              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {questions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => { setCurrentIdx(i); setTimerKey((prev) => prev + 1); }}
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      border: i === currentIdx ? "2px solid var(--color-primary)" : "1px solid var(--color-border)",
                      background: answers[q._id] ? "var(--color-primary)" : i === currentIdx ? "var(--color-primary-light)" : "var(--color-surface)",
                      color: answers[q._id] ? "#fff" : "var(--color-text-secondary)",
                      fontSize: "12px",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              {currentIdx < questions.length - 1 ? (
                <button onClick={nextQuestion} className="btn btn-primary">
                  Next →
                </button>
              ) : (
                <button onClick={submitQuiz} className="btn btn-success btn-lg" disabled={submitting}>
                  {submitting ? "Submitting..." : "✅ Submit Quiz"}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default InterviewPrep;
