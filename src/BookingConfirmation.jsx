import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const BookingConfirmation = () => {
  const { state } = useLocation()
  const navigate = useNavigate()

  const [booking, setBooking] = useState(state?.booking || null)
  const [isEditing, setIsEditing] = useState(false)
  const [isCancelled, setIsCancelled] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [showCancelConfirm, setShowCancelConfirm] = useState(false)
  const [editForm, setEditForm] = useState({})
  const [editErrors, setEditErrors] = useState({})
  const [saveSuccess, setSaveSuccess] = useState(false)

  useEffect(() => {
    if (booking) {
      setEditForm({
        fullName: booking.guest.fullName,
        email: booking.guest.email,
        phone: booking.guest.phone,
        checkIn: booking.stay.checkIn,
        checkOut: booking.stay.checkOut,
        payment: booking.payment.method,
      })
      setIsCancelled(booking.payment.status === "Cancelled")
    }
  }, [])

  if (!booking) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#f8fafc", fontFamily: "sans-serif" }}>
        <p style={{ fontSize: "48px" }}>🏨</p>
        <h2 style={{ color: "#1a1a1a" }}>No booking found</h2>
        <button onClick={() => navigate("/")}
          style={{ marginTop: "16px", padding: "12px 28px", background: "#1a1a1a", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px" }}>
          Go Home
        </button>
      </div>
    )
  }

  const { bookingId, bookedAt, hotel, payment } = booking

  const formatDate = (d) => {
    if (!d) return "—"
    return new Date(d).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" })
  }

  const calcNights = (ci, co) => {
    if (!ci || !co) return 0
    const diff = new Date(co) - new Date(ci)
    return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)))
  }

  const validateEdit = () => {
    const errs = {}
    if (!editForm.fullName.trim()) errs.fullName = "Name is required"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editForm.email)) errs.email = "Valid email required"
    if (!/^[6-9]\d{9}$/.test(editForm.phone)) errs.phone = "Valid 10-digit phone required"
    if (!editForm.checkIn) errs.checkIn = "Check-in required"
    if (!editForm.checkOut) errs.checkOut = "Check-out required"
    if (editForm.checkIn && editForm.checkOut && editForm.checkIn >= editForm.checkOut)
      errs.checkOut = "Check-out must be after check-in"
    return errs
  }

  // ---- Save Edits ----
  const handleSaveEdit = () => {
    const errs = validateEdit()
    if (Object.keys(errs).length > 0) { setEditErrors(errs); return }

    const nights = calcNights(editForm.checkIn, editForm.checkOut)
    const totalAmount = nights * parseInt(hotel.pricePerNight)

    const updatedBooking = {
      ...booking,
      guest: { fullName: editForm.fullName, email: editForm.email, phone: editForm.phone },
      stay: { checkIn: editForm.checkIn, checkOut: editForm.checkOut, nights },
      payment: { ...booking.payment, method: editForm.payment, totalAmount },
      lastEditedAt: new Date().toISOString(),
    }

    // Update in localStorage
    const all = JSON.parse(localStorage.getItem("nexus_bookings") || "[]")
    const idx = all.findIndex(b => b.bookingId === bookingId)
    if (idx !== -1) { all[idx] = updatedBooking; localStorage.setItem("nexus_bookings", JSON.stringify(all)) }

    setBooking(updatedBooking)
    setIsEditing(false)
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  // ---- Cancel Booking ----
  const handleCancel = () => {
    const updatedBooking = {
      ...booking,
      payment: { ...booking.payment, status: "Cancelled" },
      cancelledAt: new Date().toISOString(),
    }
    const all = JSON.parse(localStorage.getItem("nexus_bookings") || "[]")
    const idx = all.findIndex(b => b.bookingId === bookingId)
    if (idx !== -1) { all[idx] = updatedBooking; localStorage.setItem("nexus_bookings", JSON.stringify(all)) }

    setBooking(updatedBooking)
    setIsCancelled(true)
    setShowCancelConfirm(false)
  }

  // ---- Delete Booking ----
  const handleDelete = () => {
    const all = JSON.parse(localStorage.getItem("nexus_bookings") || "[]")
    const updated = all.filter(b => b.bookingId !== bookingId)
    localStorage.setItem("nexus_bookings", JSON.stringify(updated))
    navigate("/")
  }

  const nights = calcNights(
    isEditing ? editForm.checkIn : booking.stay.checkIn,
    isEditing ? editForm.checkOut : booking.stay.checkOut
  )
  const previewTotal = isEditing ? nights * parseInt(hotel.pricePerNight) : booking.payment.totalAmount

  // ---- Styles ----
  const cardStyle = {
    background: "white", borderRadius: "14px", overflow: "hidden",
    marginBottom: "18px", boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
    border: "1px solid #f1f5f9",
  }

  const cardHeaderStyle = {
    background: "#1a1a1a", padding: "13px 22px",
    display: "flex", alignItems: "center", gap: "8px",
  }

  const cardHeaderText = {
    color: "#c9a96e", fontSize: "10px",
    letterSpacing: "3px", textTransform: "uppercase",
    fontWeight: "700", fontFamily: "sans-serif", margin: 0,
  }

  // Column table row
  const TableRow = ({ icon, label, value, highlight }) => (
    <div style={{
      display: "grid", gridTemplateColumns: "32px 180px 1fr",
      alignItems: "center", padding: "12px 22px",
      borderBottom: "1px solid #f8fafc",
      background: highlight ? "#faf7f2" : "white",
    }}>
      <span style={{ fontSize: "16px" }}>{icon}</span>
      <span style={{ fontSize: "12px", fontWeight: "700", color: "#94a3b8", letterSpacing: "0.5px", textTransform: "uppercase" }}>{label}</span>
      <span style={{ fontSize: "14px", fontWeight: "600", color: highlight ? "#c9a96e" : "#1a1a1a", textAlign: "right" }}>{value}</span>
    </div>
  )

  const inputStyle = (err) => ({
    width: "100%", padding: "9px 13px", border: `1px solid ${err ? "#ef4444" : "#e2e8f0"}`,
    borderRadius: "8px", fontSize: "14px", outline: "none",
    fontFamily: "sans-serif", boxSizing: "border-box",
  })

  const labelStyle = {
    fontSize: "11px", fontWeight: "700", letterSpacing: "1px",
    textTransform: "uppercase", color: "#64748b",
    display: "block", marginBottom: "5px",
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", fontFamily: "sans-serif" }}>

      {/* TOP NAV */}
      <div style={{ background: "#1a1a1a", padding: "16px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "36px", height: "36px",
            background: "linear-gradient(135deg, #c9a96e, #a07840)",
            display: "flex", alignItems: "center", justifyContent: "center",
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
          }}>
            <span style={{ color: "white", fontSize: "15px", fontFamily: "'Playfair Display', Georgia, serif", fontWeight: "700" }}>N</span>
          </div>
          <span style={{ color: "white", fontFamily: "'Playfair Display', Georgia, serif", fontSize: "16px", letterSpacing: "5px" }}>NEXUS</span>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={() => navigate(-1)}
            style={{ background: "transparent", border: "1px solid #444", color: "#c9a96e", padding: "7px 18px", borderRadius: "4px", cursor: "pointer", fontSize: "12px", letterSpacing: "1px" }}>
            ← Back
          </button>
          {!isCancelled && !isEditing && (
            <button onClick={() => setIsEditing(true)}
              style={{ background: "#c9a96e", border: "none", color: "#1a1a1a", padding: "7px 18px", borderRadius: "4px", cursor: "pointer", fontSize: "12px", fontWeight: "700", letterSpacing: "1px" }}>
              ✏️ Edit
            </button>
          )}
        </div>
      </div>

      <div style={{ maxWidth: "720px", margin: "32px auto", padding: "0 20px" }}>

        {/* SUCCESS TOAST */}
        {saveSuccess && (
          <div style={{ background: "#dcfce7", border: "1px solid #86efac", borderRadius: "10px", padding: "12px 20px", marginBottom: "16px", display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "18px" }}>✅</span>
            <span style={{ color: "#15803d", fontWeight: "600", fontSize: "14px" }}>Booking updated successfully!</span>
          </div>
        )}

        {/* CANCELLED BANNER */}
        {isCancelled && (
          <div style={{ background: "#fee2e2", border: "1px solid #fca5a5", borderRadius: "10px", padding: "14px 20px", marginBottom: "16px", display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "20px" }}>❌</span>
            <div>
              <p style={{ margin: 0, fontWeight: "700", color: "#dc2626", fontSize: "15px" }}>Booking Cancelled</p>
              <p style={{ margin: 0, color: "#ef4444", fontSize: "12px" }}>This booking has been cancelled. You may delete it below.</p>
            </div>
          </div>
        )}

        {/* STATUS HEADER CARD */}
        <div style={{ background: "white", borderRadius: "14px", padding: "28px", textAlign: "center", marginBottom: "18px", boxShadow: "0 2px 16px rgba(0,0,0,0.07)", border: "1px solid #f1f5f9" }}>
          <div style={{
            width: "64px", height: "64px", borderRadius: "50%",
            background: isCancelled ? "#fee2e2" : "#dcfce7",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 14px", fontSize: "28px",
          }}>
            {isCancelled ? "❌" : "✅"}
          </div>
          <h1 style={{ fontSize: "22px", fontFamily: "'Playfair Display', Georgia, serif", color: "#1a1a1a", margin: "0 0 6px" }}>
            {isCancelled ? "Booking Cancelled" : "Booking Confirmed!"}
          </h1>
          <p style={{ color: "#64748b", fontSize: "13px", margin: "0 0 14px" }}>
            {isCancelled ? "Your booking has been cancelled." : "Your reservation is active and confirmed."}
          </p>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#faf7f2", border: "1px solid #f0e8d8", borderRadius: "8px", padding: "8px 20px" }}>
            <span style={{ fontSize: "11px", color: "#999", textTransform: "uppercase", letterSpacing: "1px" }}>Booking ID</span>
            <span style={{ fontSize: "15px", fontWeight: "700", color: "#c9a96e" }}>{bookingId}</span>
          </div>
          <p style={{ color: "#94a3b8", fontSize: "12px", marginTop: "10px" }}>Booked on {formatDate(bookedAt)}</p>
          {booking.lastEditedAt && (
            <p style={{ color: "#94a3b8", fontSize: "11px", marginTop: "4px" }}>Last edited: {formatDate(booking.lastEditedAt)}</p>
          )}
        </div>

        {/* ========== EDIT MODE ========== */}
        {isEditing ? (
          <div style={{ background: "white", borderRadius: "14px", overflow: "hidden", marginBottom: "18px", boxShadow: "0 2px 16px rgba(0,0,0,0.07)" }}>
            <div style={{ background: "#1a1a1a", padding: "14px 22px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p style={{ ...cardHeaderText, color: "#c9a96e" }}>✏️ Edit Booking Details</p>
              <button onClick={() => { setIsEditing(false); setEditErrors({}) }}
                style={{ background: "transparent", border: "1px solid #555", color: "#aaa", padding: "5px 14px", borderRadius: "4px", cursor: "pointer", fontSize: "12px" }}>
                Cancel Edit
              </button>
            </div>

            <div style={{ padding: "24px" }}>

              {/* Guest Info */}
              <p style={{ fontSize: "11px", fontWeight: "700", color: "#c9a96e", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "16px" }}>Guest Information</p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "4px" }}>
                <div>
                  <label style={labelStyle}>Full Name</label>
                  <input value={editForm.fullName} onChange={e => { setEditForm({ ...editForm, fullName: e.target.value }); setEditErrors({ ...editErrors, fullName: "" }) }}
                    style={inputStyle(editErrors.fullName)} placeholder="Full Name" />
                  {editErrors.fullName && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "3px" }}>⚠ {editErrors.fullName}</p>}
                </div>
                <div>
                  <label style={labelStyle}>Phone</label>
                  <input value={editForm.phone} maxLength={10}
                    onChange={e => { setEditForm({ ...editForm, phone: e.target.value.replace(/\D/, "") }); setEditErrors({ ...editErrors, phone: "" }) }}
                    style={inputStyle(editErrors.phone)} placeholder="10-digit phone" />
                  {editErrors.phone && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "3px" }}>⚠ {editErrors.phone}</p>}
                </div>
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={labelStyle}>Email</label>
                <input value={editForm.email} onChange={e => { setEditForm({ ...editForm, email: e.target.value }); setEditErrors({ ...editErrors, email: "" }) }}
                  style={inputStyle(editErrors.email)} placeholder="Email address" />
                {editErrors.email && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "3px" }}>⚠ {editErrors.email}</p>}
              </div>

              {/* Dates */}
              <p style={{ fontSize: "11px", fontWeight: "700", color: "#c9a96e", textTransform: "uppercase", letterSpacing: "2px", margin: "20px 0 16px" }}>Stay Dates</p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "16px" }}>
                <div>
                  <label style={labelStyle}>Check-In</label>
                  <input type="date" value={editForm.checkIn}
                    onChange={e => { setEditForm({ ...editForm, checkIn: e.target.value }); setEditErrors({ ...editErrors, checkIn: "" }) }}
                    style={inputStyle(editErrors.checkIn)} />
                  {editErrors.checkIn && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "3px" }}>⚠ {editErrors.checkIn}</p>}
                </div>
                <div>
                  <label style={labelStyle}>Check-Out</label>
                  <input type="date" value={editForm.checkOut}
                    onChange={e => { setEditForm({ ...editForm, checkOut: e.target.value }); setEditErrors({ ...editErrors, checkOut: "" }) }}
                    style={inputStyle(editErrors.checkOut)} />
                  {editErrors.checkOut && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "3px" }}>⚠ {editErrors.checkOut}</p>}
                </div>
              </div>

              {/* Live nights preview */}
              {nights > 0 && (
                <div style={{ background: "#faf7f2", border: "1px solid #f0e8d8", borderRadius: "8px", padding: "10px 16px", marginBottom: "20px", display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "13px", color: "#666" }}>🌙 {nights} night{nights > 1 ? "s" : ""}</span>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: "#1a1a1a" }}>₹{hotel.pricePerNight} × {nights} = ₹{previewTotal.toLocaleString()}</span>
                </div>
              )}

              {/* Payment Method */}
              <p style={{ fontSize: "11px", fontWeight: "700", color: "#c9a96e", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "12px" }}>Payment Method</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "24px" }}>
                {[
                  { value: "credit_card", label: "💳 Credit Card" },
                  { value: "debit_card", label: "🏦 Debit Card" },
                  { value: "upi", label: "📱 UPI" },
                  { value: "net_banking", label: "🌐 Net Banking" },
                ].map(opt => (
                  <div key={opt.value} onClick={() => setEditForm({ ...editForm, payment: opt.value })}
                    style={{
                      padding: "10px 14px", borderRadius: "8px", cursor: "pointer", fontSize: "13px",
                      border: editForm.payment === opt.value ? "2px solid #c9a96e" : "1px solid #e2e8f0",
                      background: editForm.payment === opt.value ? "#faf7f2" : "white",
                      fontWeight: editForm.payment === opt.value ? "700" : "400",
                      color: editForm.payment === opt.value ? "#1a1a1a" : "#555",
                      transition: "all 0.15s", userSelect: "none",
                    }}>
                    {opt.label}
                  </div>
                ))}
              </div>

              <button onClick={handleSaveEdit}
                style={{ width: "100%", padding: "13px", background: "#c9a96e", border: "none", borderRadius: "10px", color: "#1a1a1a", fontSize: "14px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer" }}>
                💾 Save Changes
              </button>
            </div>
          </div>

        ) : (
          /* ========== VIEW MODE — COLUMN FORMAT ========== */
          <>
            {/* Hotel Card */}
            <div style={cardStyle}>
              <div style={cardHeaderStyle}>
                <span style={{ fontSize: "14px" }}>🏨</span>
                <p style={cardHeaderText}>Hotel Details</p>
              </div>
              <TableRow icon="🏷️" label="Hotel Name" value={hotel.name} />
              <TableRow icon="⭐" label="Category" value={"★".repeat(hotel.stars) + " Star"} />
              <TableRow icon="📍" label="Distance" value={hotel.distance} />
              <TableRow icon="🌟" label="Rating" value={`${hotel.rating} / 5.0`} />
              <TableRow icon="🏙️" label="City" value={hotel.city?.charAt(0).toUpperCase() + hotel.city?.slice(1)} />
            </div>

            {/* Guest Card */}
            <div style={cardStyle}>
              <div style={cardHeaderStyle}>
                <span style={{ fontSize: "14px" }}>👤</span>
                <p style={cardHeaderText}>Guest Details</p>
              </div>
              <TableRow icon="👤" label="Full Name" value={booking.guest.fullName} />
              <TableRow icon="📧" label="Email" value={booking.guest.email} />
              <TableRow icon="📞" label="Phone" value={booking.guest.phone} />
            </div>

            {/* Stay Card */}
            <div style={cardStyle}>
              <div style={cardHeaderStyle}>
                <span style={{ fontSize: "14px" }}>📅</span>
                <p style={cardHeaderText}>Stay Details</p>
              </div>
              <TableRow icon="📅" label="Check-In" value={formatDate(booking.stay.checkIn)} />
              <TableRow icon="📅" label="Check-Out" value={formatDate(booking.stay.checkOut)} />
              <TableRow icon="🌙" label="Total Nights" value={`${booking.stay.nights} night${booking.stay.nights > 1 ? "s" : ""}`} />
            </div>

            {/* Payment Card */}
            <div style={cardStyle}>
              <div style={cardHeaderStyle}>
                <span style={{ fontSize: "14px" }}>💳</span>
                <p style={cardHeaderText}>Payment Details</p>
              </div>
              <TableRow icon="💳" label="Payment Method" value={booking.payment.method.replace(/_/g, " ").toUpperCase()} />
              <TableRow icon="💰" label="Price / Night" value={`₹${parseInt(hotel.pricePerNight).toLocaleString()}`} />
              <TableRow icon="🌙" label="Nights" value={booking.stay.nights} />
              <TableRow icon="📊" label="Status"
                value={
                  <span style={{
                    padding: "3px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "700",
                    background: isCancelled ? "#fee2e2" : "#dcfce7",
                    color: isCancelled ? "#dc2626" : "#16a34a",
                  }}>
                    {booking.payment.status}
                  </span>
                }
              />
              <div style={{ display: "grid", gridTemplateColumns: "32px 180px 1fr", alignItems: "center", padding: "14px 22px", background: "#1a1a1a", borderRadius: "0 0 14px 14px" }}>
                <span style={{ fontSize: "16px" }}>💎</span>
                <span style={{ fontSize: "12px", fontWeight: "700", color: "#c9a96e", letterSpacing: "0.5px", textTransform: "uppercase" }}>Total Amount</span>
                <span style={{ fontSize: "22px", fontWeight: "700", color: "white", textAlign: "right" }}>₹{booking.payment.totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </>
        )}

        {/* JSON Viewer */}
        <details style={{ background: "white", borderRadius: "12px", padding: "14px 20px", marginBottom: "18px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", border: "1px solid #f1f5f9" }}>
          <summary style={{ fontWeight: "700", fontSize: "12px", color: "#94a3b8", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer" }}>
            🗂 View Raw JSON Data
          </summary>
          <pre style={{ marginTop: "14px", background: "#0f172a", borderRadius: "8px", padding: "16px", fontSize: "12px", overflowX: "auto", color: "#7dd3fc", lineHeight: "1.6" }}>
            {JSON.stringify(booking, null, 2)}
          </pre>
        </details>

        {/* ACTION BUTTONS */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", paddingBottom: "40px" }}>
          <button onClick={() => navigate("/")}
            style={{ padding: "13px", background: "white", border: "2px solid #1a1a1a", borderRadius: "10px", color: "#1a1a1a", fontSize: "13px", fontWeight: "700", cursor: "pointer" }}>
            🏠 Home
          </button>
          <button onClick={() => window.print()}
            style={{ padding: "13px", background: "#1a1a1a", border: "none", borderRadius: "10px", color: "#c9a96e", fontSize: "13px", fontWeight: "700", cursor: "pointer" }}>
            🖨 Print
          </button>
          {!isCancelled ? (
            <button onClick={() => setShowCancelConfirm(true)}
              style={{ padding: "13px", background: "#fff7ed", border: "2px solid #f97316", borderRadius: "10px", color: "#ea580c", fontSize: "13px", fontWeight: "700", cursor: "pointer" }}>
              🚫 Cancel
            </button>
          ) : (
            <button onClick={() => setShowDeleteConfirm(true)}
              style={{ padding: "13px", background: "#fee2e2", border: "2px solid #ef4444", borderRadius: "10px", color: "#dc2626", fontSize: "13px", fontWeight: "700", cursor: "pointer" }}>
              🗑 Delete
            </button>
          )}
        </div>
      </div>

      {/* ===== CANCEL CONFIRM POPUP ===== */}
      {showCancelConfirm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 }}
          onClick={() => setShowCancelConfirm(false)}>
          <div style={{ background: "white", borderRadius: "16px", padding: "32px", maxWidth: "380px", width: "90%", textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}
            onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>🚫</div>
            <h3 style={{ fontSize: "18px", color: "#1a1a1a", marginBottom: "8px" }}>Cancel Booking?</h3>
            <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "24px" }}>
              Are you sure you want to cancel <b>{hotel.name}</b>? This action cannot be undone.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <button onClick={() => setShowCancelConfirm(false)}
                style={{ padding: "11px", background: "white", border: "2px solid #e2e8f0", borderRadius: "8px", color: "#64748b", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                Keep Booking
              </button>
              <button onClick={handleCancel}
                style={{ padding: "11px", background: "#ef4444", border: "none", borderRadius: "8px", color: "white", fontSize: "13px", fontWeight: "700", cursor: "pointer" }}>
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== DELETE CONFIRM POPUP ===== */}
      {showDeleteConfirm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 }}
          onClick={() => setShowDeleteConfirm(false)}>
          <div style={{ background: "white", borderRadius: "16px", padding: "32px", maxWidth: "380px", width: "90%", textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}
            onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>🗑️</div>
            <h3 style={{ fontSize: "18px", color: "#1a1a1a", marginBottom: "8px" }}>Delete Record?</h3>
            <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "24px" }}>
              This will permanently delete booking <b>{bookingId}</b> from all records.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <button onClick={() => setShowDeleteConfirm(false)}
                style={{ padding: "11px", background: "white", border: "2px solid #e2e8f0", borderRadius: "8px", color: "#64748b", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                Keep Record
              </button>
              <button onClick={handleDelete}
                style={{ padding: "11px", background: "#dc2626", border: "none", borderRadius: "8px", color: "white", fontSize: "13px", fontWeight: "700", cursor: "pointer" }}>
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BookingConfirmation
