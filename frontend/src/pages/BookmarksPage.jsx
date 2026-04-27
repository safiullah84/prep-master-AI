// BookmarksPage — view and manage bookmarked questions

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import toast from "react-hot-toast";

const BookmarksPage = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    try {
      const res = await axiosInstance.get(API_PATHS.BOOKMARK.GET_ALL);
      setBookmarks(res.data.data || []);
    } catch {
      toast.error("Failed to load bookmarks");
    } finally {
      setLoading(false);
    }
  };

  const removeBookmark = async (questionId) => {
    try {
      await axiosInstance.delete(API_PATHS.BOOKMARK.REMOVE(questionId));
      setBookmarks((prev) => prev.filter((b) => b.question?._id !== questionId));
      toast.success("Bookmark removed");
    } catch {
      toast.error("Failed to remove bookmark");
    }
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="page container" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
          <div className="animate-pulse">Loading bookmarks...</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="page container" style={{ maxWidth: "800px", paddingBottom: "60px" }}>
        <div className="page-header animate-fade-in">
          <h1 className="page-title">⭐ Bookmarked Questions</h1>
          <p className="page-subtitle">
            {bookmarks.length} saved question{bookmarks.length !== 1 ? "s" : ""} for review
          </p>
        </div>

        {bookmarks.length === 0 ? (
          <div className="card" style={{ padding: "60px", textAlign: "center" }}>
            <p style={{ fontSize: "48px", marginBottom: "12px" }}>⭐</p>
            <p style={{ color: "var(--color-text-secondary)" }}>
              No bookmarks yet. Star questions during quizzes to save them here!
            </p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {bookmarks.map((bm) => {
              const q = bm.question;
              if (!q) return null;
              const isExpanded = expandedId === q._id;

              return (
                <div key={bm._id} className="card animate-fade-in" style={{ overflow: "hidden" }}>
                  <div
                    onClick={() => setExpandedId(isExpanded ? null : q._id)}
                    style={{
                      padding: "18px 20px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: "15px", marginBottom: "4px" }}>
                        {q.question}
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>
                        {bm.session?.role || "Session"} · {q.difficulty || "medium"}
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeBookmark(q._id);
                        }}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontSize: "18px",
                          padding: "4px",
                        }}
                        title="Remove bookmark"
                      >
                        🗑️
                      </button>
                      <span style={{ color: "var(--color-text-muted)", transform: isExpanded ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>
                        ▼
                      </span>
                    </div>
                  </div>

                  {isExpanded && q.answer && (
                    <div
                      style={{
                        padding: "0 20px 18px",
                        borderTop: "1px solid var(--color-border-light)",
                        paddingTop: "16px",
                        fontSize: "14px",
                        lineHeight: 1.7,
                        color: "var(--color-text-secondary)",
                        whiteSpace: "pre-wrap",
                      }}
                    >
                      {q.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookmarksPage;
