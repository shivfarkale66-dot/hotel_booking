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
  const [allBookings, setAllBookings] = useState([])
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("All Bookings")
  const [editingRowId, setEditingRowId] = useState(null)
  const [rowEditForm, setRowEditForm] = useState({})
  const [activeTab, setActiveTab] = useState("table")

  // ✅ Sirf logged-in gmail ki bookings dikhengi — ye "dashboard" ka core fix hai.
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser") || "null")

  useEffect(() => {
    // Login guard: bina login kiye koi bookings dashboard nahi dekh sakta.
    if (!loggedInUser) {
      alert("Apni bookings dekhne ke liye pehle login karein")
      navigate("/login")
      return
    }

    const stored = JSON.parse(localStorage.getItem("nexus_bookings") || "[]")
    // Purani bookings jinme ownerGmail nahi tha unhe unke guest.email
    // ke basis par match kar dete hain, warna wo kisi ko bhi dikh jayengi.
    const myEmail = loggedInUser.gmail.toLowerCase()
    const mine = stored.filter(b => (b.ownerGmail || b.guest?.email || "").toLowerCase() === myEmail)
    setAllBookings(mine)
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

  const formatDate = (d) => {
    if (!d) return "—"
    return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
  }

  const calcNights = (ci, co) => {
    if (!ci || !co) return 0
    const diff = new Date(co) - new Date(ci)
    return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)))
  }

  const filteredBookings = allBookings.filter(b => {
    const q = searchQuery.toLowerCase()
    const matchSearch =
      b.guest.fullName.toLowerCase().includes(q) ||
      b.guest.email.toLowerCase().includes(q) ||
      (b.guest.phone || "").includes(q)
    const matchStatus = filterStatus === "All Bookings" || b.payment.status === filterStatus
    return matchSearch && matchStatus
  })

  const handleExport = () => {
    const headers = ["#", "Name", "Email", "Phone", "Hotel", "Check In", "Check Out", "Nights", "Amount", "Status", "Booking ID"]
    const rows = filteredBookings.map((b, i) => [
      i + 1, b.guest.fullName, b.guest.email, b.guest.phone,
      b.hotel.name, b.stay.checkIn, b.stay.checkOut,
      b.stay.nights, b.payment.totalAmount, b.payment.status, b.bookingId,
    ])
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url; a.download = "nexus_bookings.csv"; a.click()
    URL.revokeObjectURL(url)
  }

  const startRowEdit = (b) => {
    setEditingRowId(b.bookingId)
    setRowEditForm({
      fullName: b.guest.fullName, email: b.guest.email, phone: b.guest.phone || "",
      checkIn: b.stay.checkIn, checkOut: b.stay.checkOut, status: b.payment.status,
    })
  }

  const saveRowEdit = (bookingId) => {
    const all = JSON.parse(localStorage.getItem("nexus_bookings") || "[]")
    const idx = all.findIndex(b => b.bookingId === bookingId)
    if (idx !== -1) {
      const nights = calcNights(rowEditForm.checkIn, rowEditForm.checkOut)
      const totalAmount = nights * parseInt(all[idx].hotel.pricePerNight)
      all[idx] = {
        ...all[idx],
        guest: { ...all[idx].guest, fullName: rowEditForm.fullName, email: rowEditForm.email, phone: rowEditForm.phone },
        stay: { ...all[idx].stay, checkIn: rowEditForm.checkIn, checkOut: rowEditForm.checkOut, nights },
        payment: { ...all[idx].payment, status: rowEditForm.status, totalAmount },
        lastEditedAt: new Date().toISOString(),
      }
      localStorage.setItem("nexus_bookings", JSON.stringify(all))
      // Store me sab users ki bookings hoti hain — state me hamesha sirf
      // apni (loggedInUser.gmail) wali dobara filter karke rakhte hain.
      const myEmail = loggedInUser.gmail.toLowerCase()
      setAllBookings(all.filter(b => (b.ownerGmail || b.guest?.email || "").toLowerCase() === myEmail))
      if (booking && booking.bookingId === bookingId) setBooking(all[idx])
    }
    setEditingRowId(null)
  }

  const deleteRow = (bookingId) => {
    const all = JSON.parse(localStorage.getItem("nexus_bookings") || "[]")
    const updated = all.filter(b => b.bookingId !== bookingId)
    localStorage.setItem("nexus_bookings", JSON.stringify(updated))
    const myEmail = loggedInUser.gmail.toLowerCase()
    setAllBookings(updated.filter(b => (b.ownerGmail || b.guest?.email || "").toLowerCase() === myEmail))
    if (booking && booking.bookingId === bookingId) navigate("/")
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

  const handleSaveEdit = () => {
    if (!booking) return
    const errs = validateEdit()
    if (Object.keys(errs).length > 0) { setEditErrors(errs); return }
    const nights = calcNights(editForm.checkIn, editForm.checkOut)
    const totalAmount = nights * parseInt(booking.hotel.pricePerNight)
    const updatedBooking = {
      ...booking,
      guest: { fullName: editForm.fullName, email: editForm.email, phone: editForm.phone },
      stay: { checkIn: editForm.checkIn, checkOut: editForm.checkOut, nights },
      payment: { ...booking.payment, method: editForm.payment, totalAmount },
      lastEditedAt: new Date().toISOString(),
    }
    const all = JSON.parse(localStorage.getItem("nexus_bookings") || "[]")
    const idx = all.findIndex(b => b.bookingId === booking.bookingId)
    if (idx !== -1) { all[idx] = updatedBooking; localStorage.setItem("nexus_bookings", JSON.stringify(all)) }
    setBooking(updatedBooking)
    setAllBookings(all.filter(b => (b.ownerGmail || b.guest?.email || "").toLowerCase() === loggedInUser.gmail.toLowerCase()))
    setIsEditing(false)
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const handleCancel = () => {
    if (!booking) return
    const updatedBooking = { ...booking, payment: { ...booking.payment, status: "Cancelled" }, cancelledAt: new Date().toISOString() }
    const all = JSON.parse(localStorage.getItem("nexus_bookings") || "[]")
    const idx = all.findIndex(b => b.bookingId === booking.bookingId)
    if (idx !== -1) { all[idx] = updatedBooking; localStorage.setItem("nexus_bookings", JSON.stringify(all)) }
    setBooking(updatedBooking)
    setAllBookings(all.filter(b => (b.ownerGmail || b.guest?.email || "").toLowerCase() === loggedInUser.gmail.toLowerCase()))
    setIsCancelled(true)
    setShowCancelConfirm(false)
  }

  const handleDelete = () => {
    if (!booking) return
    const all = JSON.parse(localStorage.getItem("nexus_bookings") || "[]")
    const updated = all.filter(b => b.bookingId !== booking.bookingId)
    localStorage.setItem("nexus_bookings", JSON.stringify(updated))
    navigate("/")
  }

  const nights = booking ? calcNights(
    isEditing ? editForm.checkIn : booking.stay.checkIn,
    isEditing ? editForm.checkOut : booking.stay.checkOut
  ) : 0
  const previewTotal = booking
    ? (isEditing ? nights * parseInt(booking.hotel.pricePerNight) : booking.payment.totalAmount)
    : 0

  const getAvatar = (name) => {
    const parts = (name || "?").split(" ")
    return (parts[0]?.[0] || "") + (parts[1]?.[0] || "")
  }
  const avatarColors = ["#7c3aed", "#db2777", "#ea580c", "#16a34a", "#0284c7", "#9333ea"]
  const getAvatarColor = (name) => avatarColors[(name?.charCodeAt(0) || 0) % avatarColors.length]

  const statusStyle = (status) => {
    if (status === "Confirmed") return { bg: "rgba(22,163,74,0.12)", color: "#16a34a", border: "1px solid #16a34a44" }
    if (status === "Cancelled") return { bg: "rgba(239,68,68,0.12)", color: "#ef4444", border: "1px solid #ef444444" }
    return { bg: "rgba(234,179,8,0.12)", color: "#ca8a04", border: "1px solid #ca8a0444" }
  }

  // Dark table inputs
  const inputRowStyle = {
    background: "#1a2540", border: "1px solid #2a3a5a", borderRadius: "6px",
    color: "white", fontSize: "12px", padding: "5px 8px", outline: "none",
    fontFamily: "sans-serif", width: "100%", boxSizing: "border-box",
  }

  // White detail inputs
  const inputDetailStyle = (err) => ({
    width: "100%", padding: "10px 14px",
    border: `1.5px solid ${err ? "#ef4444" : "#e2e8f0"}`,
    borderRadius: "8px", fontSize: "14px", outline: "none",
    fontFamily: "sans-serif", boxSizing: "border-box",
    background: "white", color: "#1a1a1a",
    transition: "border 0.2s",
  })

  const labelStyle = {
    fontSize: "11px", fontWeight: "700", letterSpacing: "1px",
    textTransform: "uppercase", color: "#94a3b8",
    display: "block", marginBottom: "6px",
  }

  // ---- White detail card ----
  const dCardStyle = {
    background: "white", borderRadius: "14px", overflow: "hidden",
    marginBottom: "16px", border: "1px solid #e2e8f0",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
  }

  const dCardHeader = (icon, title) => (
    <div style={{ background: "#1a1a1a", padding: "13px 22px", display: "flex", alignItems: "center", gap: "10px" }}>
      <span>{icon}</span>
      <span style={{ color: "#c9a96e", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "700" }}>{title}</span>
    </div>
  )

  // White TableRow
  const DTableRow = ({ icon, label, value, highlight, last }) => (
    <div style={{
      display: "grid", gridTemplateColumns: "36px 1fr 1fr",
      alignItems: "center", padding: "13px 22px",
      borderBottom: last ? "none" : "1px solid #f1f5f9",
      background: highlight ? "#faf7f2" : "white",
    }}>
      <span style={{ fontSize: "15px" }}>{icon}</span>
      <span style={{ fontSize: "12px", fontWeight: "700", color: "#94a3b8", letterSpacing: "1px", textTransform: "uppercase" }}>{label}</span>
      <span style={{ fontSize: "14px", fontWeight: "600", color: highlight ? "#c9a96e" : "#1a1a1a", textAlign: "right" }}>{value}</span>
    </div>
  )

  return (
    <div style={{ minHeight: "100vh", background: "#060d1a", fontFamily: "sans-serif" }}>

      {/* ===== TOP NAV (dark) ===== */}
      <div style={{
        background: "linear-gradient(90deg,#060d1a,#0d1a2d)", padding: "16px 40px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        position: "sticky", top: 0, zIndex: 100, borderBottom: "1px solid #1a2a40",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "36px", height: "36px", background: "linear-gradient(135deg,#c9a96e,#a07840)",
            display: "flex", alignItems: "center", justifyContent: "center",
            clipPath: "polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)",
          }}>
            <span style={{ color: "white", fontSize: "15px", fontFamily: "Georgia,serif", fontWeight: "700" }}>N</span>
          </div>
          <span style={{ color: "white", fontFamily: "Georgia,serif", fontSize: "16px", letterSpacing: "5px" }}>NEXUS</span>
        </div>
        <div className="flex gap-2.5 items-center">
          <button onClick={() => navigate(-1)}
            className="border border-[#1a2a40] text-[#c9a96e] px-4 py-1.5 rounded text-xs bg-transparent hover:bg-[#1a2a40] transition">
            ← Back
          </button>
          <button onClick={() => navigate("/profile")}
            className="border border-[#1a2a40] text-[#c9a96e] px-4 py-1.5 rounded text-xs bg-transparent hover:bg-[#1a2a40] transition">
            👤 Profile
          </button>
          {activeTab === "detail" && !isCancelled && !isEditing && (
            <button onClick={() => setIsEditing(true)}
              className="bg-[#1a1a1a] border border-[#333] text-white px-4 py-1.5 rounded text-xs font-bold">
              ✏️ Edit
            </button>
          )}
        </div>
      </div>

      {/* ===== TABS ===== */}
      <div style={{ background: "#091221", borderBottom: "1px solid #1a2a40", display: "flex" }}>
        {[
          { key: "table", label: "📋 My Bookings" },
      
        ].map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            style={{
              padding: "14px 32px", background: "transparent", border: "none",
              borderBottom: activeTab === tab.key ? "2px solid #c9a96e" : "2px solid transparent",
              color: activeTab === tab.key ? "#c9a96e" : "#4a6080",
              fontSize: "12px", fontWeight: "700", letterSpacing: "2px",
              textTransform: "uppercase", cursor: "pointer",
            }}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ===================== TABLE TAB (dark) ===================== */}
      {activeTab === "table" && (
        <div style={{ padding: "28px 32px" }}>

          {/* Toolbar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", gap: "16px", flexWrap: "wrap" }}>
            <div style={{ position: "relative", flex: 1, maxWidth: "340px" }}>
              <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#4a6080", fontSize: "14px" }}>🔍</span>
              <input type="text" placeholder="Search by name, email or phone..."
                value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                style={{ width: "100%", padding: "10px 14px 10px 36px", background: "#0d1a2d", border: "1px solid #1a2a40", borderRadius: "8px", color: "white", fontSize: "13px", outline: "none", fontFamily: "sans-serif", boxSizing: "border-box" }} />
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#0d1a2d", border: "1px solid #1a2a40", borderRadius: "8px", padding: "8px 14px" }}>
                <span style={{ color: "#4a6080", fontSize: "13px" }}>▼</span>
                <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
                  style={{ background: "transparent", border: "none", color: "white", fontSize: "13px", outline: "none", cursor: "pointer", fontFamily: "sans-serif" }}>
                  <option value="All Bookings" style={{ background: "#0d1a2d" }}>All Bookings</option>
                  <option value="Confirmed" style={{ background: "#0d1a2d" }}>Confirmed</option>
                  <option value="Cancelled" style={{ background: "#0d1a2d" }}>Cancelled</option>
                  <option value="Pending" style={{ background: "#0d1a2d" }}>Pending</option>
                </select>
              </div>
              <button onClick={handleExport}
                style={{ background: "#7c3aed", border: "none", color: "white", padding: "10px 20px", borderRadius: "8px", cursor: "pointer", fontSize: "13px", fontWeight: "700" }}>
                ↓ Export
              </button>
            </div>
          </div>

          {/* Table */}
          <div style={{ background: "#0d1a2d", borderRadius: "14px", overflow: "hidden", border: "1px solid #1a2a40", overflowX: "auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "50px 160px 180px 140px 160px 110px 110px 80px 110px 120px 160px", padding: "14px 16px", background: "#091221", borderBottom: "1px solid #1a2a40", minWidth: "1380px" }}>
              {["#", "User", "Email", "Phone", "Hotel", "Check In", "Check Out", "Guests", "Amount", "Status", "Actions"].map((h, i) => (
                <span key={h} style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1.5px", color: "#4a6080", textTransform: "uppercase", textAlign: i === 0 ? "center" : "left", whiteSpace: "nowrap" }}>{h}</span>
              ))}
            </div>

            {filteredBookings.length === 0 && (
              <div style={{ textAlign: "center", padding: "60px 20px", color: "#4a6080" }}>
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>📋</div>
                <p>No bookings found</p>
              </div>
            )}

            <div style={{ minWidth: "1380px" }}>
              {filteredBookings.map((b, idx) => {
                const isEditingThis = editingRowId === b.bookingId
                const st = statusStyle(b.payment.status)
                const isCurrentBooking = booking && booking.bookingId === b.bookingId

                return (
                  <div key={b.bookingId}
                    style={{
                      display: "grid", gridTemplateColumns: "50px 160px 180px 140px 160px 110px 110px 80px 110px 120px 160px",
                      padding: "14px 16px", alignItems: "center",
                      borderBottom: idx < filteredBookings.length - 1 ? "1px solid #0d1526" : "none",
                      background: isCurrentBooking ? "rgba(201,169,110,0.05)" : "transparent",
                    }}
                    onMouseEnter={e => { if (!isCurrentBooking) e.currentTarget.style.background = "rgba(255,255,255,0.02)" }}
                    onMouseLeave={e => { e.currentTarget.style.background = isCurrentBooking ? "rgba(201,169,110,0.05)" : "transparent" }}
                  >
                    <span style={{ fontSize: "13px", color: "#4a6080", textAlign: "center", fontWeight: "600" }}>{idx + 1}</span>

                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: getAvatarColor(b.guest.fullName), display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "700", color: "white", flexShrink: 0, textTransform: "uppercase" }}>
                        {getAvatar(b.guest.fullName)}
                      </div>
                      {isEditingThis
                        ? <input value={rowEditForm.fullName} onChange={e => setRowEditForm({ ...rowEditForm, fullName: e.target.value })} style={{ ...inputRowStyle, width: "100px" }} />
                        : <span style={{ fontSize: "13px", color: "white", fontWeight: "600", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {b.guest.fullName}
                            {isCurrentBooking && <span style={{ marginLeft: "4px", fontSize: "9px", background: "#c9a96e", color: "#060d1a", padding: "1px 5px", borderRadius: "3px", fontWeight: "700" }}>YOU</span>}
                          </span>
                      }
                    </div>

                    {isEditingThis
                      ? <input value={rowEditForm.email} onChange={e => setRowEditForm({ ...rowEditForm, email: e.target.value })} style={inputRowStyle} />
                      : <span style={{ fontSize: "12px", color: "#64748b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{b.guest.email}</span>
                    }

                    {isEditingThis
                      ? <input value={rowEditForm.phone} maxLength={10} onChange={e => setRowEditForm({ ...rowEditForm, phone: e.target.value.replace(/\D/, "") })} style={inputRowStyle} />
                      : <span style={{ fontSize: "12px", color: "#64748b" }}>{b.guest.phone ? `+91 ${b.guest.phone}` : "—"}</span>
                    }

                    <span style={{ fontSize: "12px", color: "#e2e8f0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{b.hotel.name}</span>

                    {isEditingThis
                      ? <input type="date" value={rowEditForm.checkIn} onChange={e => setRowEditForm({ ...rowEditForm, checkIn: e.target.value })} style={{ ...inputRowStyle, colorScheme: "dark" }} />
                      : <span style={{ fontSize: "12px", color: "#e2e8f0" }}>{formatDate(b.stay.checkIn)}</span>
                    }

                    {isEditingThis
                      ? <input type="date" value={rowEditForm.checkOut} onChange={e => setRowEditForm({ ...rowEditForm, checkOut: e.target.value })} style={{ ...inputRowStyle, colorScheme: "dark" }} />
                      : <span style={{ fontSize: "12px", color: "#e2e8f0" }}>{formatDate(b.stay.checkOut)}</span>
                    }

                    <span style={{ fontSize: "12px", color: "#e2e8f0", textAlign: "center" }}>{b.stay.nights}</span>
                    <span style={{ fontSize: "13px", color: "white", fontWeight: "700" }}>₹{b.payment.totalAmount.toLocaleString()}</span>

                    {isEditingThis
                      ? <select value={rowEditForm.status} onChange={e => setRowEditForm({ ...rowEditForm, status: e.target.value })} style={{ ...inputRowStyle, padding: "5px 6px" }}>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Pending">Pending</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      : <span style={{ display: "inline-block", padding: "4px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "700", background: st.bg, color: st.color, border: st.border, whiteSpace: "nowrap" }}>
                          {b.payment.status}
                        </span>
                    }

                    <div style={{ display: "flex", gap: "6px" }}>
                      {isEditingThis ? (
                        <>
                          <button onClick={() => saveRowEdit(b.bookingId)} style={{ padding: "5px 10px", background: "#16a34a", border: "none", borderRadius: "6px", color: "white", fontSize: "11px", fontWeight: "700", cursor: "pointer" }}>✓</button>
                          <button onClick={() => setEditingRowId(null)} style={{ padding: "5px 10px", background: "#374151", border: "none", borderRadius: "6px", color: "white", fontSize: "11px", cursor: "pointer" }}>✕</button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => startRowEdit(b)} style={{ padding: "5px 12px", background: "#3b82f6", border: "none", borderRadius: "6px", color: "white", fontSize: "11px", fontWeight: "700", cursor: "pointer" }}>✏️ Edit</button>
                          <button onClick={() => deleteRow(b.bookingId)} style={{ padding: "5px 12px", background: "#ef4444", border: "none", borderRadius: "6px", color: "white", fontSize: "11px", fontWeight: "700", cursor: "pointer" }}>🗑 Delete</button>
                        </>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {filteredBookings.length > 0 && (
            <div style={{ marginTop: "14px", display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#4a6080", fontSize: "12px" }}>Showing {filteredBookings.length} of {allBookings.length} bookings</span>
              <span style={{ color: "#4a6080", fontSize: "12px" }}>Total: ₹{filteredBookings.reduce((s, b) => s + (b.payment.totalAmount || 0), 0).toLocaleString()}</span>
            </div>
          )}
        </div>
      )}

      {/* ===================== DETAIL TAB (WHITE) ===================== */}
      {activeTab === "detail" && (
        <div style={{ background: "#f1f5f9", minHeight: "calc(100vh - 113px)" }}>
          <div style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 20px" }}>

            {!booking ? (
              <div style={{ textAlign: "center", padding: "80px 20px", color: "#94a3b8" }}>
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>🎫</div>
                <p>No booking selected.</p>
                <button onClick={() => navigate("/")} style={{ marginTop: "16px", padding: "12px 28px", background: "#1a1a1a", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "700" }}>Book Now</button>
              </div>
            ) : (
              <>
                {/* Toast */}
                {saveSuccess && (
                  <div style={{ background: "#dcfce7", border: "1px solid #86efac", borderRadius: "10px", padding: "12px 20px", marginBottom: "16px", display: "flex", gap: "10px", alignItems: "center" }}>
                    <span>✅</span>
                    <span style={{ color: "#15803d", fontWeight: "600", fontSize: "14px" }}>Booking updated successfully!</span>
                  </div>
                )}

                {/* Cancelled Banner */}
                {isCancelled && (
                  <div style={{ background: "#fee2e2", border: "1px solid #fca5a5", borderRadius: "10px", padding: "14px 20px", marginBottom: "16px", display: "flex", gap: "10px", alignItems: "center" }}>
                    <span style={{ fontSize: "20px" }}>❌</span>
                    <div>
                      <p style={{ margin: 0, fontWeight: "700", color: "#dc2626" }}>Booking Cancelled</p>
                      <p style={{ margin: 0, color: "#ef4444", fontSize: "12px" }}>This booking has been cancelled.</p>
                    </div>
                  </div>
                )}

                {/* Status Header — white card */}
                <div style={{ background: "white", borderRadius: "14px", padding: "28px", textAlign: "center", marginBottom: "16px", border: "1px solid #e2e8f0", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                  <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: isCancelled ? "#fee2e2" : "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", fontSize: "28px" }}>
                    {isCancelled ? "❌" : "✅"}
                  </div>
                  <h1 style={{ fontSize: "22px", fontFamily: "'Playfair Display',Georgia,serif", color: "#1a1a1a", margin: "0 0 6px" }}>
                    {isCancelled ? "Booking Cancelled" : "Booking Confirmed!"}
                  </h1>
                  <p style={{ color: "#64748b", fontSize: "13px", margin: "0 0 16px" }}>
                    {isCancelled ? "Your booking has been cancelled." : "Your reservation is active and confirmed."}
                  </p>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#faf7f2", border: "1px solid #f0e8d8", borderRadius: "8px", padding: "8px 20px" }}>
                    <span style={{ fontSize: "11px", color: "#999", textTransform: "uppercase", letterSpacing: "1px" }}>Booking ID</span>
                    <span style={{ fontSize: "15px", fontWeight: "700", color: "#c9a96e" }}>{booking.bookingId}</span>
                  </div>
                  <p style={{ color: "#94a3b8", fontSize: "12px", marginTop: "10px" }}>Booked on {formatDate(booking.bookedAt)}</p>
                  {booking.lastEditedAt && <p style={{ color: "#94a3b8", fontSize: "11px" }}>Last edited: {formatDate(booking.lastEditedAt)}</p>}
                </div>

                {/* EDIT MODE — white */}
                {isEditing ? (
                  <div style={{ ...dCardStyle, marginBottom: "16px" }}>
                    <div style={{ background: "#1a1a1a", padding: "14px 22px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ color: "#c9a96e", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "700" }}>✏️ Edit Booking</span>
                      <button onClick={() => { setIsEditing(false); setEditErrors({}) }}
                        style={{ background: "transparent", border: "1px solid #444", color: "#aaa", padding: "5px 14px", borderRadius: "4px", cursor: "pointer", fontSize: "12px" }}>
                        Cancel
                      </button>
                    </div>
                    <div style={{ padding: "24px", background: "white" }}>
                      <p style={{ fontSize: "11px", fontWeight: "700", color: "#c9a96e", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "14px" }}>Guest Info</p>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "4px" }}>
                        <div>
                          <label style={labelStyle}>Full Name</label>
                          <input value={editForm.fullName} onChange={e => { setEditForm({ ...editForm, fullName: e.target.value }); setEditErrors({ ...editErrors, fullName: "" }) }} style={inputDetailStyle(editErrors.fullName)} placeholder="Full Name" />
                          {editErrors.fullName && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "3px" }}>⚠ {editErrors.fullName}</p>}
                        </div>
                        <div>
                          <label style={labelStyle}>Phone</label>
                          <input value={editForm.phone} maxLength={10} onChange={e => { setEditForm({ ...editForm, phone: e.target.value.replace(/\D/, "") }); setEditErrors({ ...editErrors, phone: "" }) }} style={inputDetailStyle(editErrors.phone)} placeholder="Phone" />
                          {editErrors.phone && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "3px" }}>⚠ {editErrors.phone}</p>}
                        </div>
                      </div>
                      <div style={{ marginBottom: "16px" }}>
                        <label style={labelStyle}>Email</label>
                        <input value={editForm.email} onChange={e => { setEditForm({ ...editForm, email: e.target.value }); setEditErrors({ ...editErrors, email: "" }) }} style={inputDetailStyle(editErrors.email)} placeholder="Email" />
                        {editErrors.email && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "3px" }}>⚠ {editErrors.email}</p>}
                      </div>

                      <p style={{ fontSize: "11px", fontWeight: "700", color: "#c9a96e", textTransform: "uppercase", letterSpacing: "2px", margin: "20px 0 14px" }}>Stay Dates</p>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
                        <div>
                          <label style={labelStyle}>Check-In</label>
                          <input type="date" value={editForm.checkIn} onChange={e => { setEditForm({ ...editForm, checkIn: e.target.value }); setEditErrors({ ...editErrors, checkIn: "" }) }} style={inputDetailStyle(editErrors.checkIn)} />
                          {editErrors.checkIn && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "3px" }}>⚠ {editErrors.checkIn}</p>}
                        </div>
                        <div>
                          <label style={labelStyle}>Check-Out</label>
                          <input type="date" value={editForm.checkOut} onChange={e => { setEditForm({ ...editForm, checkOut: e.target.value }); setEditErrors({ ...editErrors, checkOut: "" }) }} style={inputDetailStyle(editErrors.checkOut)} />
                          {editErrors.checkOut && <p style={{ color: "#ef4444", fontSize: "11px", marginTop: "3px" }}>⚠ {editErrors.checkOut}</p>}
                        </div>
                      </div>

                      {nights > 0 && (
                        <div style={{ background: "#faf7f2", border: "1px solid #f0e8d8", borderRadius: "8px", padding: "10px 16px", marginBottom: "20px", display: "flex", justifyContent: "space-between" }}>
                          <span style={{ fontSize: "13px", color: "#666" }}>🌙 {nights} night{nights > 1 ? "s" : ""}</span>
                          <span style={{ fontSize: "13px", fontWeight: "700", color: "#1a1a1a" }}>₹{previewTotal.toLocaleString()}</span>
                        </div>
                      )}

                      <div style={{ display: "flex", gap: "10px" }}>
                        <button onClick={() => { setIsEditing(false); setEditErrors({}) }}
                          style={{ flex: 1, padding: "12px", background: "white", border: "2px solid #e2e8f0", borderRadius: "8px", color: "#64748b", cursor: "pointer", fontWeight: "600" }}>
                          Cancel
                        </button>
                        <button onClick={handleSaveEdit}
                          style={{ flex: 1, padding: "12px", background: "#1a1a1a", border: "none", borderRadius: "8px", color: "white", fontWeight: "700", cursor: "pointer" }}>
                          Save Changes
                        </button>
                      </div>
                    </div>
                  </div>

                ) : (

                  <>
                    <div style={dCardStyle}>
                      {dCardHeader("🏨", "Hotel Details")}
                      <DTableRow icon="🏨" label="Hotel" value={booking.hotel.name} />
                      <DTableRow icon="⭐" label="Rating" value={`${'★'.repeat(booking.hotel.stars)}`} highlight />
                      <DTableRow icon="📍" label="Distance" value={booking.hotel.distance} last />
                    </div>

                    <div style={dCardStyle}>
                      {dCardHeader("👤", "Guest Details")}
                      <DTableRow icon="👤" label="Name" value={booking.guest.fullName} />
                      <DTableRow icon="📧" label="Email" value={booking.guest.email} />
                      <DTableRow icon="📱" label="Phone" value={booking.guest.phone || "—"} />
                      <DTableRow icon="🛏️" label="Room Type" value={booking.guest.roomType} last />
                    </div>

                    <div style={dCardStyle}>
                      {dCardHeader("📅", "Stay Details")}
                      <DTableRow icon="📅" label="Check-In" value={formatDate(booking.stay.checkIn)} />
                      <DTableRow icon="📅" label="Check-Out" value={formatDate(booking.stay.checkOut)} />
                      <DTableRow icon="🌙" label="Nights" value={booking.stay.nights} />
                      <DTableRow icon="💰" label="Total Amount" value={`₹${booking.payment.totalAmount.toLocaleString()}`} highlight last />
                    </div>

                    {!isCancelled && (
                      <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
                        <button onClick={() => setShowCancelConfirm(true)}
                          style={{ flex: 1, padding: "13px", background: "white", border: "2px solid #fca5a5", borderRadius: "8px", color: "#dc2626", fontWeight: "700", cursor: "pointer" }}>
                          🚫 Cancel Booking
                        </button>
                        <button onClick={() => setShowDeleteConfirm(true)}
                          style={{ flex: 1, padding: "13px", background: "#1a1a1a", border: "none", borderRadius: "8px", color: "white", fontWeight: "700", cursor: "pointer" }}>
                          🗑️ Delete Record
                        </button>
                      </div>
                    )}
                  </>
                )}

              </>
            )}
          </div>
        </div>
      )}

      {/* CANCEL CONFIRM */}
      {showCancelConfirm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 }} onClick={() => setShowCancelConfirm(false)}>
          <div style={{ background: "white", borderRadius: "16px", padding: "32px", maxWidth: "380px", width: "90%", textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>🚫</div>
            <h3 style={{ color: "#1a1a1a", marginBottom: "8px" }}>Cancel Booking?</h3>
            <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "24px" }}>Cancel <b>{booking?.hotel?.name}</b>? This cannot be undone.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <button onClick={() => setShowCancelConfirm(false)} style={{ padding: "11px", background: "white", border: "2px solid #e2e8f0", borderRadius: "8px", color: "#64748b", cursor: "pointer", fontWeight: "600" }}>Keep It</button>
              <button onClick={handleCancel} style={{ padding: "11px", background: "#1a1a1a", border: "none", borderRadius: "8px", color: "white", fontWeight: "700", cursor: "pointer" }}>Yes, Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM */}
      {showDeleteConfirm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 }} onClick={() => setShowDeleteConfirm(false)}>
          <div style={{ background: "white", borderRadius: "16px", padding: "32px", maxWidth: "380px", width: "90%", textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>🗑️</div>
            <h3 style={{ color: "#1a1a1a", marginBottom: "8px" }}>Delete Record?</h3>
            <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "24px" }}>Permanently delete <b>{booking?.bookingId}</b>?</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <button onClick={() => setShowDeleteConfirm(false)} style={{ padding: "11px", background: "white", border: "2px solid #e2e8f0", borderRadius: "8px", color: "#64748b", cursor: "pointer", fontWeight: "600" }}>Keep It</button>
              <button onClick={handleDelete} style={{ padding: "11px", background: "#1a1a1a", border: "none", borderRadius: "8px", color: "white", fontWeight: "700", cursor: "pointer" }}>Yes, Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BookingConfirmation