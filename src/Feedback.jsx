import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { useLanguage } from "./LanguageContext";

function Feedback() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser") || "null");

  const [form, setForm] = useState({
    name: loggedInUser?.username || "",
    email: loggedInUser?.gmail || "",
    category: "General",
    message: "",
  });
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [myFeedback, setMyFeedback] = useState([]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("nexus_feedback") || "[]");
    // Sirf isi gmail ki feedback dikhayenge (agar login hai), warna kuch nahi
    if (loggedInUser) {
      setMyFeedback(all.filter((f) => (f.email || "").toLowerCase() === loggedInUser.gmail.toLowerCase()));
    }
  }, [submitted]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Valid email is required";
    if (!form.message.trim() || form.message.trim().length < 10) errs.message = "Please write at least 10 characters";
    if (rating === 0) errs.rating = "Please select a rating";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const feedbackEntry = {
      id: "FB" + Date.now(),
      name: form.name,
      email: form.email,
      category: form.category,
      message: form.message,
      rating,
      submittedAt: new Date().toISOString(),
    };

    const all = JSON.parse(localStorage.getItem("nexus_feedback") || "[]");
    all.push(feedbackEntry);
    localStorage.setItem("nexus_feedback", JSON.stringify(all));

    setSubmitted(true);
    setForm({ ...form, message: "" });
    setRating(0);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div style={{ fontFamily: "sans-serif", background: "#faf9f7", minHeight: "100vh" }}>
      {/* Top bar */}
      <div
        style={{
          background: "linear-gradient(90deg,#060d1a,#0d1a2d)",
          padding: "16px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ color: "#c9a96e", fontFamily: "Georgia,serif", fontSize: "18px", letterSpacing: "4px" }}>
          NEXUS · {t("feedback").toUpperCase()}
        </span>
        <button
          onClick={() => navigate(-1)}
          className="border border-[#1a2a40] text-[#c9a96e] px-4 py-1.5 rounded text-xs bg-transparent hover:bg-[#1a2a40] transition"
        >
          ← Back
        </button>
      </div>

      <div style={{ maxWidth: "640px", margin: "0 auto", padding: "50px 20px" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <p style={{ color: "#c9a96e", fontSize: "12px", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "10px" }}>
            We'd Love To Hear From You
          </p>
          <h1 style={{ fontSize: "30px", color: "#1a1a1a", fontFamily: "'Playfair Display', Georgia, serif" }}>
            Share Your Feedback
          </h1>
        </div>

        {submitted && (
          <div
            style={{
              background: "#dcfce7",
              border: "1px solid #86efac",
              borderRadius: "10px",
              padding: "14px 20px",
              marginBottom: "20px",
              color: "#15803d",
              fontWeight: 600,
              fontSize: 14,
              textAlign: "center",
            }}
          >
            ✅ Thank you! Your feedback has been submitted.
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          style={{
            background: "white",
            borderRadius: "14px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            padding: "28px",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            <div>
              <label style={labelStyle}>Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                style={inputStyle(errors.name)}
                placeholder="Your Name"
              />
              {errors.name && <p style={errStyle}>⚠ {errors.name}</p>}
            </div>
            <div>
              <label style={labelStyle}>Email</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                style={inputStyle(errors.email)}
                placeholder="you@example.com"
                readOnly={!!loggedInUser}
              />
              {errors.email && <p style={errStyle}>⚠ {errors.email}</p>}
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Category</label>
            <select name="category" value={form.category} onChange={handleChange} style={inputStyle()}>
              <option>General</option>
              <option>Booking Experience</option>
              <option>Room Quality</option>
              <option>Staff & Service</option>
              <option>Website / App</option>
              <option>Complaint</option>
            </select>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Your Rating</label>
            <div style={{ display: "flex", gap: 6 }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  style={{
                    fontSize: 26,
                    cursor: "pointer",
                    color: (hoverRating || rating) >= star ? "#f59e0b" : "#e2e8f0",
                    transition: "color 0.15s",
                  }}
                />
              ))}
            </div>
            {errors.rating && <p style={errStyle}>⚠ {errors.rating}</p>}
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={labelStyle}>Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              style={{ ...inputStyle(errors.message), resize: "vertical" }}
              placeholder="Tell us about your experience..."
            />
            {errors.message && <p style={errStyle}>⚠ {errors.message}</p>}
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: 14,
              background: "#1a1a1a",
              border: "none",
              borderRadius: 8,
              color: "white",
              fontWeight: 700,
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            Submit Feedback
          </button>
        </form>

        {/* Past feedback (only for logged-in user) */}
        {loggedInUser && myFeedback.length > 0 && (
          <div style={{ marginTop: 32 }}>
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#c9a96e",
                textTransform: "uppercase",
                letterSpacing: 2,
                marginBottom: 14,
              }}
            >
              Your Previous Feedback
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {myFeedback
                .slice()
                .reverse()
                .map((f) => (
                  <div
                    key={f.id}
                    style={{
                      background: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: 10,
                      padding: "14px 18px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#1a1a1a" }}>{f.category}</span>
                      <span style={{ fontSize: 11, color: "#94a3b8" }}>{formatDate(f.submittedAt)}</span>
                    </div>
                    <div style={{ marginBottom: 6 }}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <FaStar key={s} style={{ color: s <= f.rating ? "#f59e0b" : "#e2e8f0", fontSize: 12 }} />
                      ))}
                    </div>
                    <p style={{ fontSize: 13, color: "#64748b", margin: 0, lineHeight: 1.5 }}>{f.message}</p>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const labelStyle = {
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: 1,
  textTransform: "uppercase",
  color: "#94a3b8",
  display: "block",
  marginBottom: 6,
};

const inputStyle = (err) => ({
  width: "100%",
  padding: "10px 14px",
  border: `1.5px solid ${err ? "#ef4444" : "#e2e8f0"}`,
  borderRadius: 8,
  fontSize: 14,
  outline: "none",
  fontFamily: "sans-serif",
  boxSizing: "border-box",
  background: "white",
  color: "#1a1a1a",
});

const errStyle = { color: "#ef4444", fontSize: 11, marginTop: 4 };

export default Feedback;