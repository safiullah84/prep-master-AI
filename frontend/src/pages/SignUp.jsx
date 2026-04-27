// SignUp Page

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const getStrength = () => {
    if (!password) return { level: 0, label: "", color: "" };
    if (password.length < 6) return { level: 1, label: "Weak", color: "var(--color-danger)" };
    if (password.length < 10) return { level: 2, label: "Fair", color: "var(--color-warning)" };
    return { level: 3, label: "Strong", color: "var(--color-success)" };
  };

  const strength = getStrength();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) return toast.error("All fields required");
    if (password.length < 6) return toast.error("Password must be at least 6 characters");
    setLoading(true);

    try {
      const res = await axiosInstance.post(API_PATHS.AUTH.SIGNUP, { name, email, password });
      if (res.data.success) {
        login(res.data.token, res.data.user || { name, email });
        toast.success("Account created!");
        navigate("/dashboard");
      } else {
        toast.error(res.data.message || "Signup failed");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div
        className="page"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
        }}
      >
        <div className="glass animate-fade-in" style={{ width: "100%", maxWidth: "420px", padding: "40px", margin: "0 16px" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <span style={{ fontSize: "40px", display: "block", marginBottom: "12px" }}>🚀</span>
            <h1 style={{ fontSize: "24px", fontWeight: 800, letterSpacing: "-0.02em" }}>Create account</h1>
            <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", marginTop: "6px" }}>
              Start your interview prep journey
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="input-group">
              <label>Name</label>
              <input name="name" type="text" className="input" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="input-group">
              <label>Email</label>
              <input name="email" type="email" className="input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input name="password" type="password" className="input" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
              {password && (
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "6px" }}>
                  <div style={{ flex: 1, height: "4px", borderRadius: "2px", background: "var(--color-border)", overflow: "hidden" }}>
                    <div style={{ width: `${(strength.level / 3) * 100}%`, height: "100%", background: strength.color, borderRadius: "2px", transition: "width 0.3s ease" }} />
                  </div>
                  <span style={{ fontSize: "12px", fontWeight: 600, color: strength.color }}>{strength.label}</span>
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: "100%", marginTop: "8px" }}>
              {loading ? "Creating..." : "Create account"}
            </button>
          </form>

          <p style={{ textAlign: "center", marginTop: "24px", fontSize: "14px", color: "var(--color-text-secondary)" }}>
            Already have an account? <Link to="/login" style={{ fontWeight: 600 }}>Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
