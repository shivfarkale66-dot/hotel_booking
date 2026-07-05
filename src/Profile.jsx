import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("loggedInUser") || "null")
  );
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({ username: "", number: "" });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
  const [stats, setStats] = useState({ total: 0, confirmed: 0, cancelled: 0, spent: 0 });

  // Login guard — bina login profile page nahi khulega
  useEffect(() => {
    if (!loggedInUser) {
      alert("Profile dekhne ke liye pehle login karein");
      navigate("/login");
      return;
    }
    setForm({ username: loggedInUser.username || "", number: loggedInUser.number || "" });

    // ✅ Sirf isi gmail ki bookings se stats banate hain
    const allBookings = JSON.parse(localStorage.getItem("nexus_bookings") || "[]");
    const myEmail = loggedInUser.gmail.toLowerCase();
    const mine = allBookings.filter(
      (b) => (b.ownerGmail || b.guest?.email || "").toLowerCase() === myEmail
    );
    setStats({
      total: mine.length,
      confirmed: mine.filter((b) => b.payment.status === "Confirmed").length,
      cancelled: mine.filter((b) => b.payment.status === "Cancelled").length,
      spent: mine
        .filter((b) => b.payment.status !== "Cancelled")
        .reduce((s, b) => s + (b.payment.totalAmount || 0), 0),
    });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const errs = {};
    if (!form.username.trim()) errs.username = "Naam required hai";
    if (form.number && !/^[6-9]\d{9}$/.test(form.number)) errs.number = "Valid 10-digit number daalein";
    return errs;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // Users list me bhi update karo, taki login ke baad naya data dikhe
    const users = JSON.parse(localStorage.getItem("user")) || [];
    const idx = users.findIndex((u) => u.gmail.toLowerCase() === loggedInUser.gmail.toLowerCase());
    const updatedUser = { ...loggedInUser, username: form.username, number: form.number };

    if (idx !== -1) {
      users[idx] = { ...users[idx], username: form.username, number: form.number };
      localStorage.setItem("user", JSON.stringify(users));
    }
    localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));

    setLoggedInUser(updatedUser);
    setIsEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLogout = () => {
    if (!window.confirm("Logout karna hai?")) return;
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  if (!loggedInUser) return null;

  const initials = (loggedInUser.username || "?")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", fontFamily: "sans-serif" }}>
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
          NEXUS · PROFILE
        </span>
        <div className="flex gap-2.5">
          <button
            onClick={() => navigate(-1)}
            className="border border-[#1a2a40] text-[#c9a96e] px-4 py-1.5 rounded text-xs bg-transparent hover:bg-[#1a2a40] transition"
          >
            ← Back
          </button>
          <button
            onClick={() => navigate("/booking-confirmation")}
            className="border border-[#1a2a40] text-[#c9a96e] px-4 py-1.5 rounded text-xs bg-transparent hover:bg-[#1a2a40] transition"
          >
            📋 My Bookings
          </button>
        </div>
      </div>

      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 20px" }}>
        {saved && (
          <div
            style={{
              background: "#dcfce7",
              border: "1px solid #86efac",
              borderRadius: "10px",
              padding: "12px 20px",
              marginBottom: "16px",
              color: "#15803d",
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            ✅ Profile updated successfully!
          </div>
        )}

        {/* Profile Card */}
        <div
          style={{
            background: "white",
            borderRadius: "14px",
            padding: "28px",
            marginBottom: "20px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "linear-gradient(135deg,#c9a96e,#a07840)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 26,
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {initials}
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ margin: 0, fontSize: 22, color: "#1a1a1a", fontFamily: "Georgia,serif" }}>
              {loggedInUser.username}
            </h1>
            <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 14 }}>{loggedInUser.gmail}</p>
          </div>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              style={{
                background: "#1a1a1a",
                border: "none",
                color: "white",
                padding: "9px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              ✏️ Edit
            </button>
          )}
        </div>

        {/* Edit / Details Card */}
        <div
          style={{
            background: "white",
            borderRadius: "14px",
            padding: "24px",
            marginBottom: "20px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          }}
        >
          <p
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#c9a96e",
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 16,
            }}
          >
            Account Details
          </p>

          {isEditing ? (
            <>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: 6 }}>
                  Full Name
                </label>
                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    border: `1.5px solid ${errors.username ? "#ef4444" : "#e2e8f0"}`,
                    borderRadius: 8,
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
                {errors.username && <p style={{ color: "#ef4444", fontSize: 11, marginTop: 4 }}>⚠ {errors.username}</p>}
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: 6 }}>
                  Phone Number
                </label>
                <input
                  name="number"
                  value={form.number}
                  maxLength={10}
                  onChange={(e) => handleChange({ target: { name: "number", value: e.target.value.replace(/\D/g, "") } })}
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    border: `1.5px solid ${errors.number ? "#ef4444" : "#e2e8f0"}`,
                    borderRadius: 8,
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
                {errors.number && <p style={{ color: "#ef4444", fontSize: 11, marginTop: 4 }}>⚠ {errors.number}</p>}
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: 6 }}>
                  Gmail (fixed)
                </label>
                <input
                  value={loggedInUser.gmail}
                  disabled
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    border: "1.5px solid #e2e8f0",
                    borderRadius: 8,
                    background: "#f1f5f9",
                    color: "#94a3b8",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={() => { setIsEditing(false); setErrors({}); setForm({ username: loggedInUser.username, number: loggedInUser.number || "" }); }}
                  style={{ flex: 1, padding: 12, background: "white", border: "2px solid #e2e8f0", borderRadius: 8, color: "#64748b", cursor: "pointer", fontWeight: 600 }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  style={{ flex: 1, padding: 12, background: "#1a1a1a", border: "none", borderRadius: 8, color: "white", fontWeight: 700, cursor: "pointer" }}
                >
                  Save Changes
                </button>
              </div>
            </>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", rowGap: 16 }}>
              <div>
                <p style={{ fontSize: 11, color: "#94a3b8", margin: 0, textTransform: "uppercase", letterSpacing: 1 }}>Phone</p>
                <p style={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a", margin: "4px 0 0" }}>
                  {loggedInUser.number || "—"}
                </p>
              </div>
              <div>
                <p style={{ fontSize: 11, color: "#94a3b8", margin: 0, textTransform: "uppercase", letterSpacing: 1 }}>Member Since</p>
                <p style={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a", margin: "4px 0 0" }}>
                  {loggedInUser.createdAt ? new Date(loggedInUser.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—"}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Stats Card */}
        <div
          style={{
            background: "white",
            borderRadius: "14px",
            padding: "24px",
            marginBottom: "20px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          }}
        >
          <p
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#c9a96e",
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 16,
            }}
          >
            My Booking Summary
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {[
              { label: "Total Bookings", value: stats.total, color: "#1a1a1a" },
              { label: "Confirmed", value: stats.confirmed, color: "#16a34a" },
              { label: "Cancelled", value: stats.cancelled, color: "#ef4444" },
              { label: "Total Spent", value: `₹${stats.spent.toLocaleString()}`, color: "#c9a96e" },
            ].map((s) => (
              <div key={s.label} style={{ background: "#faf7f2", borderRadius: 10, padding: "14px 10px", textAlign: "center" }}>
                <p style={{ fontSize: 20, fontWeight: 700, color: s.color, margin: 0 }}>{s.value}</p>
                <p style={{ fontSize: 11, color: "#64748b", margin: "4px 0 0" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: 13,
            background: "white",
            border: "2px solid #fca5a5",
            borderRadius: 8,
            color: "#dc2626",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;