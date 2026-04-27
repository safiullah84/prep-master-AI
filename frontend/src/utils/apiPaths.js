const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:9000";
const BASE_URL = `${API_BASE}/api`;

export const API_PATHS = {
  AUTH: {
    LOGIN: `${BASE_URL}/auth/login`,
    SIGNUP: `${BASE_URL}/auth/signup`,
  },
  SESSION: {
    CREATE: `${BASE_URL}/sessions/create`,
    GET_ALL: `${BASE_URL}/sessions/my-sessions`,
    GET_ONE: `${BASE_URL}/sessions`, // usage: GET_ONE/:id
  },
  AI: {
    GENERATE_QUESTIONS: `${BASE_URL}/ai/generate-questions`,
    EXPLAIN: `${BASE_URL}/ai/generate-explanation`,
  },
  BOOKMARK: {
    ADD: `${BASE_URL}/bookmarks`,
    REMOVE: (questionId) => `${BASE_URL}/bookmarks/${questionId}`,
    GET_ALL: `${BASE_URL}/bookmarks`,
    CHECK: (questionId) => `${BASE_URL}/bookmarks/check/${questionId}`,
  },
  SCORE: {
    SUBMIT: `${BASE_URL}/scores/submit`,
    HISTORY: `${BASE_URL}/scores/history`,
    SESSION: (sessionId) => `${BASE_URL}/scores/session/${sessionId}`,
  },
  LEADERBOARD: {
    GLOBAL: `${BASE_URL}/leaderboard`,
    BY_TRACK: (track) => `${BASE_URL}/leaderboard/track/${track}`,
  },
};
