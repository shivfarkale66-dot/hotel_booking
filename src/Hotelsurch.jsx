import React, { useState } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'

import img1 from './assets/hotle/1918807355_960x576.jpg'
import img2 from './assets/hotle/img2.webp'
import img3 from './assets/hotle/img3.jpg'
import img4 from './assets/hotle/img4.webp'
import img5 from './assets/hotle/img8.webp'
import img6 from './assets/hotle/img6.webp'
import img7 from './assets/hotle/img7.webp'
import img8 from './assets/hotle/img45.webp'
import img9 from './assets/hotle/taj.webp'
import img10 from './assets/hotle/radishan.webp'
import img11 from './assets/hotle/hotelidy.webp'
import './Navbar.css'

const allHotelsData = [
  { id: 1, city: "bhopal", name: "Courtyard By Marriott", stars: 5, price: "10050", rating: "4.4", reviews: "10,500", distance: "1.40 km from City Center", img: img1, lat: 23.2599, lng: 77.4126, mapQuery: "Courtyard by Marriott Bhopal" },
  { id: 2, city: "bhopal", name: "Pride Hotel Bhopal", stars: 4, price: "5000", rating: "4.4", reviews: "10,500", distance: "2.1 km from City Center", img: img2, lat: 23.2473, lng: 77.4015, mapQuery: "Pride Hotel Bhopal" },
  { id: 3, city: "bhopal", name: "Enrise by Sayaji Bhopal", stars: 5, price: "7850", rating: "4.4", reviews: "10,500", distance: "3.0 km from City Center", img: img3, lat: 23.2156, lng: 77.4304, mapQuery: "Enrise by Sayaji Bhopal" },
  { id: 4, city: "bhopal", name: "Hyatt Place Bhopal", stars: 5, price: "9650", rating: "4.5", reviews: "9,800", distance: "1.8 km from City Center", img: img4, lat: 23.2330, lng: 77.4240, mapQuery: "Hyatt Place Bhopal" },
  { id: 5, city: "bhopal", name: "Golden Tulip Bhopal", stars: 5, price: "8000", rating: "4.3", reviews: "8,200", distance: "2.5 km from City Center", img: img5, lat: 23.2680, lng: 77.4050, mapQuery: "Golden Tulip Bhopal" },
  { id: 6, city: "bhopal", name: "Hotel Oasis Blue", stars: 5, price: "9000", rating: "4.2", reviews: "7,500", distance: "4.0 km from City Center", img: img6, lat: 23.2510, lng: 77.3980, mapQuery: "Hotel Oasis Blue Bhopal" },
  { id: 7, city: "bhopal", name: "Taj LandFront Bhopal", stars: 5, price: "3505", rating: "4.7", reviews: "12,000", distance: "0.8 km from City Center", img: img9, lat: 23.2620, lng: 77.4130, mapQuery: "Taj Hotel Bhopal" },
  { id: 8, city: "bhopal", name: "Hotel Fortune INN", stars: 5, price: "2500", rating: "4.4", reviews: "10,500", distance: "3.2 km from City Center", img: img8, lat: 23.2280, lng: 77.4190, mapQuery: "Fortune Inn Bhopal" },
  { id: 9, city: "bhopal", name: "Radisson Bhopal", stars: 5, price: "7000", rating: "4.5", reviews: "9,800", distance: "2.0 km from City Center", img: img10, lat: 23.2390, lng: 77.4350, mapQuery: "Radisson Hotel Bhopal" },
  { id: 10, city: "bhopal", name: "Hotel IDYLLIC INN", stars: 5, price: "2000", rating: "4.3", reviews: "8,500", distance: "5.0 km from City Center", img: img11, lat: 23.2700, lng: 77.3900, mapQuery: "Hotel Idyllic Inn Bhopal" },
  { id: 11, city: "indore", name: "Sayaji Hotel Indore", stars: 5, price: "3200", rating: "4.7", reviews: "14,200", distance: "1.2 km from Vijay Nagar", img: img1, lat: 22.7196, lng: 75.8577, mapQuery: "Sayaji Hotel Indore" },
  { id: 12, city: "indore", name: "Radisson Blu Indore", stars: 5, price: "2800", rating: "4.5", reviews: "11,300", distance: "2.0 km from City Center", img: img10, lat: 22.7143, lng: 75.8644, mapQuery: "Radisson Blu Hotel Indore" },
  { id: 13, city: "indore", name: "Lemon Tree Hotel Indore", stars: 4, price: "1800", rating: "4.3", reviews: "8,700", distance: "3.5 km from City Center", img: img3, lat: 22.7246, lng: 75.8812, mapQuery: "Lemon Tree Hotel Indore" },
  { id: 14, city: "indore", name: "Marriott Indore", stars: 5, price: "4800", rating: "4.8", reviews: "13,500", distance: "0.9 km from Treasure Island Mall", img: img4, lat: 22.7276, lng: 75.8708, mapQuery: "Marriott Hotel Indore" },
  { id: 15, city: "indore", name: "Hotel Shreemaya Indore", stars: 4, price: "1050", rating: "4.2", reviews: "6,900", distance: "4.2 km from City Center", img: img5, lat: 22.7120, lng: 75.8530, mapQuery: "Hotel Shreemaya Indore" },
  { id: 16, city: "delhi", name: "The Imperial New Delhi", stars: 5, price: "8050", rating: "4.9", reviews: "22,400", distance: "0.5 km from Connaught Place", img: img9, lat: 28.6262, lng: 77.2194, mapQuery: "The Imperial Hotel New Delhi" },
  { id: 17, city: "delhi", name: "Hyatt Regency Delhi", stars: 5, price: "6000", rating: "4.6", reviews: "18,700", distance: "2.3 km from Bhikaji Cama Place", img: img4, lat: 28.5672, lng: 77.1855, mapQuery: "Hyatt Regency New Delhi" },
  { id: 18, city: "delhi", name: "Taj Mahal Hotel Delhi", stars: 5, price: "9504", rating: "4.9", reviews: "26,000", distance: "1.0 km from India Gate", img: img9, lat: 28.6127, lng: 77.2295, mapQuery: "Taj Mahal Hotel New Delhi" },
  { id: 19, city: "delhi", name: "Radisson Blu Delhi", stars: 5, price: "4200", rating: "4.5", reviews: "14,300", distance: "3.1 km from Dwarka Sector 13", img: img10, lat: 28.5536, lng: 77.0564, mapQuery: "Radisson Blu Delhi Dwarka" },
  { id: 20, city: "delhi", name: "Lemon Tree Premier Delhi", stars: 4, price: "22000", rating: "4.3", reviews: "9,100", distance: "4.0 km from Aerocity", img: img3, lat: 28.5562, lng: 77.1222, mapQuery: "Lemon Tree Premier Delhi Airport" },
  { id: 21, city: "jabalpur", name: "Kalchuri Residency Jabalpur", stars: 4, price: "18000", rating: "4.3", reviews: "5,400", distance: "1.5 km from City Center", img: img2, lat: 23.1815, lng: 79.9864, mapQuery: "Kalchuri Residency Jabalpur" },
  { id: 22, city: "jabalpur", name: "Hotel Samdariya Jabalpur", stars: 4, price: "20000", rating: "4.4", reviews: "6,800", distance: "2.0 km from Bhedaghat", img: img6, lat: 23.1734, lng: 79.9423, mapQuery: "Hotel Samdariya Jabalpur" },
  { id: 23, city: "jabalpur", name: "Amar Vilas Jabalpur", stars: 3, price: "1208", rating: "4.1", reviews: "4,200", distance: "3.2 km from Madan Mahal Fort", img: img7, lat: 23.1635, lng: 79.9512, mapQuery: "Amar Vilas Hotel Jabalpur" },
  { id: 24, city: "jabalpur", name: "Narmada Jacksons Hotel", stars: 4, price: "2505", rating: "4.5", reviews: "7,600", distance: "0.7 km from City Center", img: img8, lat: 23.1765, lng: 79.9560, mapQuery: "Narmada Jacksons Hotel Jabalpur" },
  { id: 25, city: "jabalpur", name: "Hotel Landmark Jabalpur", stars: 3, price: "11000", rating: "4.0", reviews: "3,900", distance: "5.0 km from Dhuandhar Falls", img: img11, lat: 23.1698, lng: 79.9301, mapQuery: "Hotel Landmark Jabalpur" },
  { id: 26, city: "mumbai", name: "Taj Mahal Palace Mumbai", stars: 5, price: "12000", rating: "5.0", reviews: "42,000", distance: "0.3 km from Gateway of India", img: img9, lat: 18.9217, lng: 72.8332, mapQuery: "Taj Mahal Palace Mumbai" },
  { id: 27, city: "mumbai", name: "The Oberoi Mumbai", stars: 5, price: "10500", rating: "4.9", reviews: "31,500", distance: "1.2 km from Nariman Point", img: img4, lat: 18.9258, lng: 72.8236, mapQuery: "The Oberoi Mumbai" },
  { id: 28, city: "mumbai", name: "Trident Hotel Mumbai", stars: 5, price: "7800", rating: "4.7", reviews: "19,800", distance: "2.0 km from Marine Drive", img: img1, lat: 18.9283, lng: 72.8218, mapQuery: "Trident Hotel Mumbai Nariman Point" },
  { id: 29, city: "mumbai", name: "Hyatt Regency Mumbai", stars: 5, price: "5500", rating: "4.6", reviews: "16,200", distance: "3.5 km from Andheri", img: img5, lat: 19.1134, lng: 72.8697, mapQuery: "Hyatt Regency Mumbai Andheri" },
  { id: 30, city: "mumbai", name: "Radisson Blu Mumbai", stars: 4, price: "10000", rating: "4.4", reviews: "12,400", distance: "4.1 km from Powai", img: img10, lat: 19.1196, lng: 72.9050, mapQuery: "Radisson Blu Mumbai Powai" },
]

const cityLabels = { bhopal: "Bhopal", indore: "Indore", delhi: "Delhi", jabalpur: "Jabalpur", mumbai: "Mumbai" }

const inputStyle = {
  width: "100%", padding: "10px 14px", border: "1px solid #e2e8f0",
  borderRadius: "8px", fontSize: "14px", outline: "none",
  fontFamily: "sans-serif", boxSizing: "border-box", marginBottom: "14px",
  transition: "border 0.2s",
}

const labelStyle = {
  fontSize: "11px", fontWeight: "700", letterSpacing: "1.5px",
  textTransform: "uppercase", color: "#64748b", display: "block", marginBottom: "5px",
}

// ✅ CSS animation for success checkmark
const successStyle = `
  @keyframes popIn {
    0% { transform: scale(0); opacity: 0; }
    70% { transform: scale(1.2); }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes fadeSlideUp {
    0% { opacity: 0; transform: translateY(16px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .success-check { animation: popIn 0.45s cubic-bezier(0.34,1.56,0.64,1) forwards; }
  .success-content { animation: fadeSlideUp 0.4s ease 0.2s both; }
`

const Hotelsurch = () => {
  const { city } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const checkIn = searchParams.get("checkIn")
  const checkOut = searchParams.get("checkOut")

  const [selectedHotel, setSelectedHotel] = useState(null)
  const [show, setShow] = useState(false)
  const [bookingHotel, setBookingHotel] = useState(null)
  const [errors, setErrors] = useState({})
  const [bookingSuccess, setBookingSuccess] = useState(false)   // ✅ NEW
  const [confirmedBooking, setConfirmedBooking] = useState(null) // ✅ NEW

  const [form, setForm] = useState({
    fullName: "", email: "", phone: "",
    checkIn: "", checkOut: "", payment: "credit_card",
  })

  const cityKey = (city || "bhopal").toLowerCase()
  const hotelsData = allHotelsData.filter(h => h.city === cityKey)
  const displayCity = cityLabels[cityKey] || city

  const getMapUrl = () => {
    if (selectedHotel)
      return `https://maps.google.com/maps?q=${encodeURIComponent(selectedHotel.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`
    return `https://maps.google.com/maps?q=${encodeURIComponent(city || 'Bhopal')}&t=&z=13&ie=UTF8&iwloc=&output=embed`
  }

  const openBooking = (e, hotel) => {
    e.stopPropagation()

    // ✅ Login check
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"))
    if (!loggedInUser) {
      const goToLogin = window.confirm("⚠️ Do you want to go to the login page?!\n\nYou need to log in first to book!?")
      if (goToLogin) navigate("/login")
      return
    }

    setBookingHotel(hotel)
    setForm({ fullName: "", email: "", phone: "", checkIn: checkIn || "", checkOut: checkOut || "", payment: "credit_card" })
    setErrors({})
    setBookingSuccess(false)
    setShow(true)
  }

  const closeModal = () => {
    setShow(false)
    setBookingSuccess(false)
    setConfirmedBooking(null)
  }

  const validate = () => {
    const newErrors = {}
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required"
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Valid email is required"
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone)) newErrors.phone = "Valid 10-digit Indian phone required"
    if (!form.checkIn) newErrors.checkIn = "Check-in date is required"
    if (!form.checkOut) newErrors.checkOut = "Check-out date is required"
    if (form.checkIn && form.checkOut && form.checkIn >= form.checkOut) newErrors.checkOut = "Check-out must be after check-in"
    return newErrors
  }

  const calcNights = () => {
    if (!form.checkIn || !form.checkOut) return 0
    const diff = new Date(form.checkOut) - new Date(form.checkIn)
    return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)))
  }

  const handleConfirm = () => {
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const nights = calcNights()
    const totalPrice = nights * parseInt(bookingHotel.price)

    const bookingData = {
      bookingId: "NXS" + Date.now(),
      bookedAt: new Date().toISOString(),
      hotel: {
        id: bookingHotel.id,
        name: bookingHotel.name,
        city: bookingHotel.city,
        stars: bookingHotel.stars,
        pricePerNight: bookingHotel.price,
        rating: bookingHotel.rating,
        distance: bookingHotel.distance,
      },
      guest: {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
      },
      stay: {
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        nights,
      },
      payment: {
        method: form.payment,
        totalAmount: totalPrice,
        currency: "INR",
        status: "Confirmed",
      },
    }

    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem("nexus_bookings") || "[]")
    existing.push(bookingData)
    localStorage.setItem("nexus_bookings", JSON.stringify(existing))

    // ✅ Show success screen instead of navigating
    setConfirmedBooking(bookingData)
    setBookingSuccess(true)
  }

  const nights = calcNights()
  const totalPrice = bookingHotel ? nights * parseInt(bookingHotel.price) : 0

  // Format date nicely: "2025-07-15" → "15 Jul 2025"
  const formatDate = (d) => {
    if (!d) return ""
    const dt = new Date(d + "T00:00:00")
    return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
  }

  return (
    <>
      {/* ✅ Inject animation keyframes */}
      <style>{successStyle}</style>

      <div className='all'>

        {/* NAVBAR */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: "#1a1a1a", height: "80px", padding: "0 40px", gap: "16px",
          position: "sticky", top: 0, zIndex: 100, borderBottom: "1px solid #2a2a2a",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", flexShrink: 0 }}>
            <div style={{
              width: "44px", height: "44px",
              background: "linear-gradient(135deg, #c9a96e, #a07840)",
              display: "flex", alignItems: "center", justifyContent: "center",
              clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            }}>
              <span style={{ color: "white", fontSize: "20px", fontFamily: "'Playfair Display', Georgia, serif", fontWeight: "700" }}>N</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "20px", fontWeight: "700", letterSpacing: "6px", color: "white", textTransform: "uppercase" }}>NEXUS</span>
              <div style={{ display: "flex", alignItems: "center", gap: "5px", margin: "3px 0" }}>
                <div style={{ flex: 1, height: "0.5px", background: "#c9a96e" }} />
                <span style={{ color: "#c9a96e", fontSize: "8px" }}>✦</span>
                <div style={{ flex: 1, height: "0.5px", background: "#c9a96e" }} />
              </div>
              <span style={{ fontFamily: "sans-serif", fontSize: "8px", fontWeight: "600", letterSpacing: "4px", color: "#c9a96e", textTransform: "uppercase" }}>HOTEL & RESORT</span>
            </div>
          </div>

          <div style={{
            display: "flex", alignItems: "center",
            background: "#111", border: "1px solid #333", borderRadius: "4px",
            overflow: "hidden", flex: 1, maxWidth: "680px",
          }}>
            <div style={{ padding: "8px 16px", borderRight: "1px solid #333", flex: 2 }}>
              <p style={{ fontSize: "9px", color: "#c9a96e", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px", fontFamily: "sans-serif" }}>Destination</p>
              <input type="text" placeholder="City or hotel name" defaultValue={city}
                style={{ background: "transparent", border: "none", outline: "none", color: "white", fontSize: "13px", width: "100%", fontFamily: "sans-serif" }} />
            </div>
            <div style={{ padding: "8px 16px", borderRight: "1px solid #333", flex: 1 }}>
              <p style={{ fontSize: "9px", color: "#c9a96e", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px", fontFamily: "sans-serif" }}>Check In</p>
              <input type="date" defaultValue={checkIn}
                style={{ background: "transparent", border: "none", outline: "none", color: "white", fontSize: "13px", width: "100%", fontFamily: "sans-serif", colorScheme: "dark" }} />
            </div>
            <div style={{ padding: "8px 16px", flex: 1 }}>
              <p style={{ fontSize: "9px", color: "#c9a96e", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px", fontFamily: "sans-serif" }}>Check Out</p>
              <input type="date" defaultValue={checkOut}
                style={{ background: "transparent", border: "none", outline: "none", color: "white", fontSize: "13px", width: "100%", fontFamily: "sans-serif", colorScheme: "dark" }} />
            </div>
          </div>

          <button style={{
            background: "transparent", border: "1px solid #c9a96e", color: "#c9a96e",
            padding: "10px 24px", fontSize: "11px", fontFamily: "sans-serif",
            letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600",
            cursor: "pointer", borderRadius: "2px", flexShrink: 0,
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#c9a96e"; e.currentTarget.style.color = "#1a1a1a" }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#c9a96e" }}
          >Search</button>
        </div>

        {/* MAIN */}
        <main className="flex" style={{ height: 'calc(100vh - 80px)' }}>

          {/* Hotel List */}
          <div className="w-1/2 overflow-y-auto p-4 bg-gray-50">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-800 capitalize">Hotels in {displayCity}</h2>
              <p className="text-sm text-gray-500">
                {hotelsData.length > 0 ? `${hotelsData.length} properties found` : `No hotels found for "${city}"`}
              </p>
              {selectedHotel && (
                <div className="mt-2 inline-flex items-center gap-2 bg-amber-50 border border-amber-300 text-amber-800 text-sm px-3 py-1 rounded-full">
                  <span>📍</span>
                  <span>Map showing: <b>{selectedHotel.name}</b></span>
                  <button onClick={() => setSelectedHotel(null)} className="ml-1 text-amber-500 font-bold">✕</button>
                </div>
              )}
            </div>

            {hotelsData.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <p style={{ fontSize: "48px" }}>🏨</p>
                <p className="text-lg font-semibold mt-3">No hotels found</p>
                <p className="text-sm mt-1">Try: <b>Bhopal, Indore, Delhi, Jabalpur, Mumbai</b></p>
              </div>
            )}

            <div className="space-y-4">
              {hotelsData.map((hotel) => (
                <div key={hotel.id} onClick={() => setSelectedHotel(hotel)}
                  className={`bg-white rounded-xl border transition-all cursor-pointer flex gap-4 p-4 hover:shadow-lg
                    ${selectedHotel?.id === hotel.id ? 'border-amber-400 shadow-lg ring-2 ring-amber-200' : 'border-gray-200 shadow-sm hover:border-amber-300'}`}
                >
                  <div className="relative flex-shrink-0">
                    <img src={hotel.img} alt={hotel.name} className="w-[180px] h-[140px] object-cover rounded-lg" />
                    {selectedHotel?.id === hotel.id && (
                      <div className="absolute top-2 left-2 text-xs px-2 py-1 rounded-full font-semibold"
                        style={{ background: "#c9a96e", color: "#1a1a1a" }}>📍 On Map</div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-gray-800 truncate">{hotel.name}</h3>
                    <p className="text-sm mt-1" style={{ color: "#c9a96e" }}>{'★'.repeat(hotel.stars)}{'☆'.repeat(5 - hotel.stars)}</p>
                    <p className="text-gray-500 text-xs mt-1">📍 {hotel.distance}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-white text-xs font-bold px-2 py-1 rounded" style={{ background: "#1a1a1a" }}>{hotel.rating}</span>
                      <span className="text-gray-500 text-xs">{hotel.reviews} reviews</span>
                    </div>
                    <p className="text-xs mt-2 font-medium" style={{ color: "#c9a96e" }}>🗺️ Click to see on map</p>
                  </div>

                  <div className="border-l border-gray-100 pl-4 flex flex-col justify-between items-center flex-shrink-0 w-[130px]">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-800">₹{hotel.price}</p>
                      <p className="text-gray-400 text-xs">per night</p>
                    </div>
                    <button
                      onClick={(e) => openBooking(e, hotel)}
                      className="w-full h-[38px] text-white rounded-lg text-sm font-semibold mt-2 transition"
                      style={{ background: "#1a1a1a" }}
                      onMouseEnter={e => e.currentTarget.style.background = "#c9a96e"}
                      onMouseLeave={e => e.currentTarget.style.background = "#1a1a1a"}
                    >Book Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="w-1/2 sticky top-0 h-full">
            <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center gap-2" style={{ borderLeft: "3px solid #c9a96e" }}>
              <span className="text-sm text-gray-600">
                {selectedHotel ? `📍 Showing: ${selectedHotel.name}` : `🗺️ Hotels in ${displayCity}`}
              </span>
            </div>
            <iframe key={selectedHotel?.id || cityKey} title="Hotel Location Map"
              src={getMapUrl()} width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" />
          </div>
        </main>
      </div>

      {/* ===================== BOOKING MODAL ===================== */}
      {show && bookingHotel && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{ background: "rgba(0,0,0,0.7)" }}
          onClick={closeModal}
        >
          <div
            style={{
              background: "white", borderRadius: "16px", width: "520px", maxHeight: "90vh",
              overflowY: "auto", boxShadow: "0 25px 60px rgba(0,0,0,0.4)",
            }}
            onClick={e => e.stopPropagation()}
          >

            {/* ✅ ========== SUCCESS SCREEN ========== */}
            {bookingSuccess && confirmedBooking ? (
              <div style={{ padding: "48px 32px 40px", textAlign: "center" }}>

                {/* Animated green circle with checkmark */}
                <div className="success-check" style={{
                  width: "88px", height: "88px", borderRadius: "50%",
                  background: "linear-gradient(135deg, #22c55e, #16a34a)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 20px",
                  boxShadow: "0 8px 32px rgba(34,197,94,0.35)",
                }}>
                  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                    <path d="M10 22L18 30L34 14" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                <div className="success-content">
                  <p style={{ fontSize: "11px", letterSpacing: "3px", color: "#c9a96e", textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: "6px" }}>
                    Booking Confirmed
                  </p>
                  <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "26px", color: "#1a1a1a", margin: "0 0 6px" }}>
                    Shukriya! 🎉
                  </h2>
                  <p style={{ color: "#888", fontSize: "13px", marginBottom: "28px" }}>
                    Aapki booking successfully ho gayi hai.
                  </p>

                  {/* Booking ID badge */}
                  <div style={{
                    display: "inline-block", background: "#f0fdf4", border: "1px solid #bbf7d0",
                    borderRadius: "20px", padding: "6px 16px", marginBottom: "24px",
                  }}>
                    <span style={{ fontSize: "12px", color: "#16a34a", fontWeight: "700", letterSpacing: "1px" }}>
                      Booking ID: {confirmedBooking.bookingId}
                    </span>
                  </div>

                  {/* Details card */}
                  <div style={{
                    background: "#faf7f2", border: "1px solid #f0e8d8",
                    borderRadius: "12px", padding: "20px 24px", textAlign: "left", marginBottom: "24px",
                  }}>
                    {/* Hotel name row */}
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px", paddingBottom: "14px", borderBottom: "1px solid #f0e8d8" }}>
                      <div style={{
                        width: "40px", height: "40px", borderRadius: "8px",
                        background: "#1a1a1a", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                      }}>
                        <span style={{ fontSize: "20px" }}>🏨</span>
                      </div>
                      <div>
                        <p style={{ fontWeight: "700", fontSize: "15px", color: "#1a1a1a", margin: 0 }}>{confirmedBooking.hotel.name}</p>
                        <p style={{ fontSize: "12px", color: "#c9a96e", margin: "2px 0 0" }}>{'★'.repeat(confirmedBooking.hotel.stars)}</p>
                      </div>
                    </div>

                    {/* Info rows */}
                    {[
                      { icon: "👤", label: "Guest", value: confirmedBooking.guest.fullName },
                      { icon: "📧", label: "Email", value: confirmedBooking.guest.email },
                      { icon: "📱", label: "Phone", value: confirmedBooking.guest.phone },
                      { icon: "📅", label: "Check-In", value: formatDate(confirmedBooking.stay.checkIn) },
                      { icon: "📅", label: "Check-Out", value: formatDate(confirmedBooking.stay.checkOut) },
                      { icon: "🌙", label: "Nights", value: `${confirmedBooking.stay.nights} night${confirmedBooking.stay.nights > 1 ? "s" : ""}` },
                      { icon: "💳", label: "Payment", value: confirmedBooking.payment.method.replace("_", " ").toUpperCase() },
                    ].map(row => (
                      <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px dashed #f0e8d8" }}>
                        <span style={{ fontSize: "13px", color: "#888" }}>{row.icon} {row.label}</span>
                        <span style={{ fontSize: "13px", fontWeight: "600", color: "#1a1a1a" }}>{row.value}</span>
                      </div>
                    ))}

                    {/* Total */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "12px", marginTop: "4px" }}>
                      <span style={{ fontSize: "14px", fontWeight: "700", color: "#1a1a1a" }}>💰 Total Paid</span>
                      <span style={{ fontSize: "22px", fontWeight: "800", color: "#c9a96e" }}>
                        ₹{confirmedBooking.payment.totalAmount.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Status pill */}
                  <div style={{ marginBottom: "24px" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: "6px",
                      background: "#f0fdf4", border: "1px solid #bbf7d0",
                      borderRadius: "20px", padding: "8px 18px",
                      fontSize: "13px", fontWeight: "600", color: "#16a34a",
                    }}>
                      <span style={{
                        width: "8px", height: "8px", borderRadius: "50%",
                        background: "#22c55e", display: "inline-block",
                      }} />
                      Payment Status: Confirmed
                    </span>
                  </div>

                  {/* Done button */}
                  <button
                    onClick={closeModal}
                    style={{
                      width: "100%", padding: "14px", background: "#1a1a1a",
                      border: "none", borderRadius: "10px", color: "white",
                      fontSize: "14px", fontWeight: "700", letterSpacing: "2px",
                      textTransform: "uppercase", cursor: "pointer", fontFamily: "sans-serif",
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = "#c9a96e"}
                    onMouseLeave={e => e.currentTarget.style.background = "#1a1a1a"}
                  >
                    ✓ Done
                  </button>
                </div>
              </div>

            ) : (
              /* ========== BOOKING FORM (original) ========== */
              <>
                {/* Modal Header */}
                <div style={{ background: "#1a1a1a", padding: "20px 24px", borderRadius: "16px 16px 0 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <p style={{ color: "#c9a96e", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", fontFamily: "sans-serif" }}>Booking</p>
                    <h2 style={{ color: "white", fontSize: "18px", fontFamily: "'Playfair Display', Georgia, serif", margin: "4px 0 0" }}>{bookingHotel.name}</h2>
                  </div>
                  <button onClick={closeModal}
                    style={{ background: "transparent", border: "1px solid #444", color: "white", width: "32px", height: "32px", borderRadius: "50%", cursor: "pointer", fontSize: "16px", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
                </div>

                {/* Hotel Summary Strip */}
                <div style={{ background: "#faf7f2", padding: "12px 24px", borderBottom: "1px solid #f0e8d8", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#c9a96e" }}>{'★'.repeat(bookingHotel.stars)}</span>
                    <span style={{ fontSize: "13px", color: "#666" }}>📍 {bookingHotel.distance}</span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ fontSize: "20px", fontWeight: "700", color: "#1a1a1a" }}>₹{bookingHotel.price}</span>
                    <span style={{ fontSize: "12px", color: "#999", marginLeft: "4px" }}>/ night</span>
                  </div>
                </div>

                {/* Form Body */}
                <div style={{ padding: "24px" }}>

                  {/* Guest Info Section */}
                  <p style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "2px", color: "#c9a96e", textTransform: "uppercase", marginBottom: "16px", fontFamily: "sans-serif" }}>Guest Information</p>

                  <label style={labelStyle}>Full Name</label>
                  <input type="text" placeholder="e.g. Rahul Sharma" value={form.fullName}
                    onChange={e => { setForm({ ...form, fullName: e.target.value }); setErrors({ ...errors, fullName: "" }) }}
                    style={{ ...inputStyle, borderColor: errors.fullName ? "#ef4444" : "#e2e8f0" }} />
                  {errors.fullName && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "-10px", marginBottom: "10px" }}>⚠ {errors.fullName}</p>}

                  <label style={labelStyle}>Email Address</label>
                  <input type="email" placeholder="e.g. rahul@gmail.com" value={form.email}
                    onChange={e => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: "" }) }}
                    style={{ ...inputStyle, borderColor: errors.email ? "#ef4444" : "#e2e8f0" }} />
                  {errors.email && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "-10px", marginBottom: "10px" }}>⚠ {errors.email}</p>}

                  <label style={labelStyle}>Phone Number</label>
                  <input type="tel" placeholder="e.g. 9876543210" maxLength={10} value={form.phone}
                    onChange={e => { setForm({ ...form, phone: e.target.value.replace(/\D/, "") }); setErrors({ ...errors, phone: "" }) }}
                    style={{ ...inputStyle, borderColor: errors.phone ? "#ef4444" : "#e2e8f0" }} />
                  {errors.phone && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "-10px", marginBottom: "10px" }}>⚠ {errors.phone}</p>}

                  {/* Stay Dates */}
                  <p style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "2px", color: "#c9a96e", textTransform: "uppercase", margin: "20px 0 16px", fontFamily: "sans-serif" }}>Stay Details</p>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <div>
                      <label style={labelStyle}>Check-In</label>
                      <input type="date" value={form.checkIn}
                        onChange={e => { setForm({ ...form, checkIn: e.target.value }); setErrors({ ...errors, checkIn: "" }) }}
                        style={{ ...inputStyle, borderColor: errors.checkIn ? "#ef4444" : "#e2e8f0" }} />
                      {errors.checkIn && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "-10px", marginBottom: "10px" }}>⚠ {errors.checkIn}</p>}
                    </div>
                    <div>
                      <label style={labelStyle}>Check-Out</label>
                      <input type="date" value={form.checkOut}
                        onChange={e => { setForm({ ...form, checkOut: e.target.value }); setErrors({ ...errors, checkOut: "" }) }}
                        style={{ ...inputStyle, borderColor: errors.checkOut ? "#ef4444" : "#e2e8f0" }} />
                      {errors.checkOut && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "-10px", marginBottom: "10px" }}>⚠ {errors.checkOut}</p>}
                    </div>
                  </div>

                  {/* Nights preview */}
                  {nights > 0 && (
                    <div style={{ background: "#faf7f2", border: "1px solid #f0e8d8", borderRadius: "8px", padding: "10px 14px", marginBottom: "14px", display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "13px", color: "#666" }}>🌙 {nights} night{nights > 1 ? "s" : ""}</span>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#1a1a1a" }}>₹{bookingHotel.price} × {nights} = ₹{totalPrice.toLocaleString()}</span>
                    </div>
                  )}

                  {/* Payment */}
                  <p style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "2px", color: "#c9a96e", textTransform: "uppercase", margin: "20px 0 16px", fontFamily: "sans-serif" }}>Payment Method</p>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "20px" }}>
                    {[
                      { value: "credit_card", label: "💳 Credit Card" },
                      { value: "debit_card", label: "🏦 Debit Card" },
                      { value: "upi", label: "📱 UPI" },
                      { value: "net_banking", label: "🌐 Net Banking" },
                    ].map(opt => (
                      <div key={opt.value} onClick={() => setForm({ ...form, payment: opt.value })}
                        style={{
                          padding: "10px 14px", borderRadius: "8px", cursor: "pointer", fontSize: "13px",
                          border: form.payment === opt.value ? "2px solid #c9a96e" : "1px solid #e2e8f0",
                          background: form.payment === opt.value ? "#faf7f2" : "white",
                          fontWeight: form.payment === opt.value ? "600" : "400",
                          color: form.payment === opt.value ? "#1a1a1a" : "#555",
                          transition: "all 0.15s",
                        }}
                      >{opt.label}</div>
                    ))}
                  </div>

                  {/* Total & Confirm */}
                  {nights > 0 && (
                    <div style={{ background: "#1a1a1a", borderRadius: "10px", padding: "14px 18px", marginBottom: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ color: "#c9a96e", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>Total Amount</span>
                      <span style={{ color: "white", fontSize: "22px", fontWeight: "700" }}>₹{totalPrice.toLocaleString()}</span>
                    </div>
                  )}

                  <button onClick={handleConfirm}
                    style={{
                      width: "100%", padding: "14px", background: "#c9a96e", border: "none",
                      borderRadius: "10px", color: "#1a1a1a", fontSize: "14px", fontWeight: "700",
                      letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer",
                      fontFamily: "sans-serif", transition: "background 0.2s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = "#a07840"}
                    onMouseLeave={e => e.currentTarget.style.background = "#c9a96e"}
                  >✓ Confirm Booking</button>
                </div>
              </>
            )}

          </div>
        </div>
      )}
    </>
  )
}

export default Hotelsurch