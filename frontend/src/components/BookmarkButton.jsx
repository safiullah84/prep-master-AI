// BookmarkButton — toggle bookmark with API calls and animation

import { useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import toast from "react-hot-toast";

const BookmarkButton = ({ questionId, sessionId, initialBookmarked = false, size = 20 }) => {
  const [isBookmarked, setIsBookmarked] = useState(initialBookmarked);
  const [loading, setLoading] = useState(false);

  const toggle = async (e) => {
    e.stopPropagation();
    if (loading) return;
    setLoading(true);

    try {
      if (isBookmarked) {
        await axiosInstance.delete(API_PATHS.BOOKMARK.REMOVE(questionId));
        setIsBookmarked(false);
        toast.success("Bookmark removed");
      } else {
        await axiosInstance.post(API_PATHS.BOOKMARK.ADD, { questionId, sessionId });
        setIsBookmarked(true);
        toast.success("Question bookmarked!");
      }
    } catch (err) {
      toast.error("Failed to update bookmark");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={toggle}
      disabled={loading}
      title={isBookmarked ? "Remove bookmark" : "Bookmark this question"}
      style={{
        background: "none",
        border: "none",
        cursor: loading ? "wait" : "pointer",
        padding: "4px",
        fontSize: `${size}px`,
        transition: "transform 0.2s ease",
        transform: isBookmarked ? "scale(1.2)" : "scale(1)",
        opacity: loading ? 0.5 : 1,
      }}
    >
      {isBookmarked ? "⭐" : "☆"}
    </button>
  );
};

export default BookmarkButton;
