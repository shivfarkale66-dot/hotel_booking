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

// Static hotel data — city wise. Ideally this would come from an API
// but for now it's hardcoded here.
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

// Room type options — form ke Room Type dropdown ke liye
const roomTypes = [
  { value: "", label: "None" },
  { value: "deluxe", label: "Deluxe Room" },
  { value: "executive", label: "Executive Suite" },
  { value: "presidential", label: "Presidential Suite" },
  { value: "twin", label: "Twin Room" },
]

// Success checkmark ke liye animation — Tailwind me directly define nahi ho sakti,
// isliye ek chota <style> tag me keyframes daal diye hain.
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
  const [bookingSuccess, setBookingSuccess] = useState(false)
  const [confirmedBooking, setConfirmedBooking] = useState(null)
  const [submitting, setSubmitting] = useState(false) // API call chal rahi hai to true

  // Form fields — naye base design jaisa: Name (first/last), Email,
  // Room Type, Check-In & Time, Check-Out & Time, Number of Guests
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "", roomType: "",
    checkIn: "", checkInTime: "", checkOut: "", checkOutTime: "",
    guests: "1", payment: "credit_card",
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

    // Login check — session info abhi bhi localStorage me hai
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"))
    if (!loggedInUser) {
      const goToLogin = window.confirm("⚠️ Do you want to go to the login page?!\n\nYou need to log in first to book!?")
      if (goToLogin) navigate("/login")
      return
    }

    setBookingHotel(hotel)
    setForm({
      // FIX: email ab loggedInUser ke gmail se auto-fill hoti hai (readOnly niche form me),
      // taki booking hamesha usi gmail ke naam par save ho jisse login kiya gaya hai —
      // koi bhi random/dusra email daal kar apni booking kisi aur ke account me mix na kar sake.
      firstName: loggedInUser.username?.split(" ")[0] || "",
      lastName: loggedInUser.username?.split(" ").slice(1).join(" ") || "",
      email: loggedInUser.gmail || "", phone: "", roomType: "",
      checkIn: checkIn || "", checkInTime: "", checkOut: checkOut || "", checkOutTime: "",
      guests: "1", payment: "credit_card",
    })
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
    if (!form.firstName.trim()) newErrors.firstName = "First name is required"
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required"
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Valid email is required"
    if (!/^[6-9]\d{9}$/.test(form.phone)) newErrors.phone = "Valid 10-digit phone number is required"
    if (!form.roomType) newErrors.roomType = "Please select a room type"
    if (!form.checkIn) newErrors.checkIn = "Check-in date is required"
    if (!form.checkOut) newErrors.checkOut = "Check-out date is required"
    if (form.checkIn && form.checkOut && form.checkIn >= form.checkOut) newErrors.checkOut = "Check-out must be after check-in"
    if (!form.guests) newErrors.guests = "Select number of guests"
    return newErrors
  }

  const calcNights = () => {
    if (!form.checkIn || !form.checkOut) return 0
    const diff = new Date(form.checkOut) - new Date(form.checkIn)
    return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)))
  }

  // Booking JSON server (db.json) me POST hoti hai
  const handleConfirm = async () => {
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const nights = calcNights()
    const totalPrice = nights * parseInt(bookingHotel.price)

    // Jis gmail se login kiya hai wahi booking ka "owner" hai — isi field se
    // BookingConfirmation dashboard filter karega ki kis user ki kaunsi booking hai.
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"))

    const bookingData = {
      bookingId: "NXS" + Date.now(),
      bookedAt: new Date().toISOString(),
      ownerGmail: (loggedInUser?.gmail || form.email).toLowerCase(),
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
        fullName: `${form.firstName} ${form.lastName}`.trim(),
        email: form.email,
        phone: form.phone,
        roomType: roomTypes.find(r => r.value === form.roomType)?.label || form.roomType,
        guests: form.guests,
      },
      stay: {
        checkIn: form.checkIn,
        checkInTime: form.checkInTime,
        checkOut: form.checkOut,
        checkOutTime: form.checkOutTime,
        nights,
      },
      payment: {
        method: form.payment,
        totalAmount: totalPrice,
        currency: "INR",
        status: "Confirmed",
      },
    }

    setSubmitting(true)

    // Save to localStorage first — this is what BookingConfirmation's table reads from.
    try {
      const existing = JSON.parse(localStorage.getItem("nexus_bookings") || "[]")
      existing.push(bookingData)
      localStorage.setItem("nexus_bookings", JSON.stringify(existing))
    } catch (error) {
      console.error("Could not save booking locally:", error)
    }

    // Optionally also POST to a local JSON server if one happens to be running.
    // This is best-effort only — booking still succeeds even if this fails.
    try {
      await fetch("http://localhost:3000/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      })
    } catch (error) {
      console.warn("JSON server not reachable, booking saved locally only.")
    }

    setConfirmedBooking(bookingData)
    setBookingSuccess(true)
    setSubmitting(false)
  }

  // Form submit handler — Enter key se ya Book Now button se dono se kaam kare
  const handleSubmit = (e) => {
    e.preventDefault()
    if (submitting) return
    handleConfirm()
  }

  const nights = calcNights()
  const totalPrice = bookingHotel ? nights * parseInt(bookingHotel.price) : 0

  // Date ko readable format me dikhane ke liye: "2025-07-15" → "15 Jul 2025"
  const formatDate = (d) => {
    if (!d) return ""
    const dt = new Date(d + "T00:00:00")
    return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
  }

  return (
    <>
      {/* Success checkmark ki animation inject karo */}
      <style>{successStyle}</style>

      <div className='all'>

        {/* NAVBAR */}
        <div className="flex items-center justify-between bg-[#1a1a1a] h-20 px-10 gap-4 sticky top-0 z-[100] border-b border-[#2a2a2a]">

          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer shrink-0">
            <div className="w-11 h-11 bg-gradient-to-br from-[#c9a96e] to-[#a07840] flex items-center justify-center [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]">
              <span className="text-white text-xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>N</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-bold tracking-[6px] text-white uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>NEXUS</span>
              <div className="flex items-center gap-1 my-1">
                <div className="flex-1 h-[0.5px] bg-[#c9a96e]" />
                <span className="text-[#c9a96e] text-[8px]">✦</span>
                <div className="flex-1 h-[0.5px] bg-[#c9a96e]" />
              </div>
              <span className="font-sans text-[8px] font-semibold tracking-[4px] text-[#c9a96e] uppercase">HOTEL & RESORT</span>
            </div>
          </div>

          {/* Search bar */}
          <div className="flex items-center bg-[#111] border border-[#333] rounded overflow-hidden flex-1 max-w-[680px]">
            <div className="px-4 py-2 border-r border-[#333] flex-[2]">
              <p className="text-[9px] text-[#c9a96e] tracking-[2px] uppercase mb-1 font-sans">Destination</p>
              <input type="text" placeholder="City or hotel name" defaultValue={city}
                className="bg-transparent border-none outline-none text-white text-[13px] w-full font-sans" />
            </div>
            <div className="px-4 py-2 border-r border-[#333] flex-1">
              <p className="text-[9px] text-[#c9a96e] tracking-[2px] uppercase mb-1 font-sans">Check In</p>
              <input type="date" defaultValue={checkIn}
                className="bg-transparent border-none outline-none text-white text-[13px] w-full font-sans [color-scheme:dark]" />
            </div>
            <div className="px-4 py-2 flex-1">
              <p className="text-[9px] text-[#c9a96e] tracking-[2px] uppercase mb-1 font-sans">Check Out</p>
              <input type="date" defaultValue={checkOut}
                className="bg-transparent border-none outline-none text-white text-[13px] w-full font-sans [color-scheme:dark]" />
            </div>
          </div>

          <button className="bg-transparent border border-[#c9a96e] text-[#c9a96e] px-6 py-2.5 text-[11px] font-sans tracking-[3px] uppercase font-semibold cursor-pointer rounded-sm shrink-0 transition-colors duration-200 hover:bg-[#c9a96e] hover:text-[#1a1a1a]">
            Search
          </button>

          <button
            onClick={() => navigate(-1)}
            className="bg-transparent border border-[#333] text-white px-4 py-2.5 text-[11px] font-sans tracking-[2px] uppercase cursor-pointer rounded-sm shrink-0 transition-colors duration-200 hover:bg-[#2a2a2a]"
          >
            ← Back
          </button>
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
                <p className="text-5xl">🏨</p>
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
                  <div className="relative shrink-0">
                    <img src={hotel.img} alt={hotel.name} className="w-[180px] h-[140px] object-cover rounded-lg" />
                    {selectedHotel?.id === hotel.id && (
                      <div className="absolute top-2 left-2 text-xs px-2 py-1 rounded-full font-semibold bg-[#c9a96e] text-[#1a1a1a]">
                        📍 On Map
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-gray-800 truncate">{hotel.name}</h3>
                    <p className="text-sm mt-1 text-[#c9a96e]">{'★'.repeat(hotel.stars)}{'☆'.repeat(5 - hotel.stars)}</p>
                    <p className="text-gray-500 text-xs mt-1">📍 {hotel.distance}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-white text-xs font-bold px-2 py-1 rounded bg-[#1a1a1a]">{hotel.rating}</span>
                      <span className="text-gray-500 text-xs">{hotel.reviews} reviews</span>
                    </div>
                    <p className="text-xs mt-2 font-medium text-[#c9a96e]">🗺️ Click to see on map</p>
                  </div>

                  <div className="border-l border-gray-100 pl-4 flex flex-col justify-between items-center shrink-0 w-[130px]">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-800">₹{hotel.price}</p>
                      <p className="text-gray-400 text-xs">per night</p>
                    </div>
                    <button
                      onClick={(e) => openBooking(e, hotel)}
                      className="w-full h-[38px] text-white rounded-lg text-sm font-semibold mt-2 transition-colors duration-200 bg-[#1a1a1a] hover:bg-[#c9a96e]"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="w-1/2 sticky top-0 h-full">
            <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center gap-2 border-l-[3px] border-l-[#c9a96e]">
              <span className="text-sm text-gray-600">
                {selectedHotel ? `📍 Showing: ${selectedHotel.name}` : `🗺️ Hotels in ${displayCity}`}
              </span>
            </div>
            <iframe key={selectedHotel?.id || cityKey} title="Hotel Location Map"
              src={getMapUrl()} width="100%" height="100%" className="border-0" allowFullScreen="" loading="lazy" />
          </div>
        </main>
      </div>

      {/* ===================== BOOKING MODAL ===================== */}
      {show && bookingHotel && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50 bg-black/70 p-4"
          onClick={closeModal}
        >
          <div
            className="rounded-2xl w-full max-w-[460px] max-h-[95vh] overflow-y-auto shadow-2xl backdrop-blur-md bg-white/90"
            onClick={e => e.stopPropagation()}
          >

            {/* ========== SUCCESS SCREEN ========== */}
            {bookingSuccess && confirmedBooking ? (
              <div className="px-8 pt-12 pb-10 text-center">

                {/* Animated green circle with checkmark */}
                <div className="success-check w-[88px] h-[88px] rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mx-auto mb-5 shadow-[0_8px_32px_rgba(34,197,94,0.35)]">
                  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                    <path d="M10 22L18 30L34 14" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                <div className="success-content">
                  <p className="text-[11px] tracking-[3px] text-[#c9a96e] uppercase font-sans mb-1.5">
                    Booking Confirmed
                  </p>
                  <h2 className="text-2xl text-[#1a1a1a] mb-1.5" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    Booking Successful! 🎉
                  </h2>
                  <p className="text-gray-400 text-[13px] mb-7">
                    Your booking has been confirmed successfully.
                  </p>

                  {/* Booking ID badge */}
                  <div className="inline-block bg-green-50 border border-green-200 rounded-full px-4 py-1.5 mb-6">
                    <span className="text-xs text-green-600 font-bold tracking-wide">
                      Booking ID: {confirmedBooking.bookingId}
                    </span>
                  </div>

                  {/* Details card */}
                  <div className="bg-[#faf7f2] border border-[#f0e8d8] rounded-xl px-6 py-5 text-left mb-6">
                    {/* Hotel name row */}
                    <div className="flex items-center gap-2.5 mb-4 pb-3.5 border-b border-[#f0e8d8]">
                      <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center shrink-0">
                        <span className="text-xl">🏨</span>
                      </div>
                      <div>
                        <p className="font-bold text-[15px] text-[#1a1a1a] m-0">{confirmedBooking.hotel.name}</p>
                        <p className="text-xs text-[#c9a96e] mt-0.5">{'★'.repeat(confirmedBooking.hotel.stars)}</p>
                      </div>
                    </div>

                    {/* Info rows */}
                    {[
                      { icon: "👤", label: "Guest", value: confirmedBooking.guest.fullName },
                      { icon: "📧", label: "Email", value: confirmedBooking.guest.email },
                      { icon: "📱", label: "Phone", value: confirmedBooking.guest.phone },
                      { icon: "🛏️", label: "Room Type", value: confirmedBooking.guest.roomType },
                      { icon: "🧑‍🤝‍🧑", label: "Guests", value: confirmedBooking.guest.guests },
                      { icon: "📅", label: "Check-In", value: `${formatDate(confirmedBooking.stay.checkIn)}${confirmedBooking.stay.checkInTime ? " · " + confirmedBooking.stay.checkInTime : ""}` },
                      { icon: "📅", label: "Check-Out", value: `${formatDate(confirmedBooking.stay.checkOut)}${confirmedBooking.stay.checkOutTime ? " · " + confirmedBooking.stay.checkOutTime : ""}` },
                      { icon: "🌙", label: "Nights", value: `${confirmedBooking.stay.nights} night${confirmedBooking.stay.nights > 1 ? "s" : ""}` },
                      { icon: "💳", label: "Payment", value: confirmedBooking.payment.method.replace("_", " ").toUpperCase() },
                    ].map(row => (
                      <div key={row.label} className="flex justify-between items-center py-1.5 border-b border-dashed border-[#f0e8d8]">
                        <span className="text-[13px] text-gray-400">{row.icon} {row.label}</span>
                        <span className="text-[13px] font-semibold text-[#1a1a1a]">{row.value}</span>
                      </div>
                    ))}

                    {/* Total */}
                    <div className="flex justify-between items-center pt-3 mt-1">
                      <span className="text-sm font-bold text-[#1a1a1a]">💰 Total Paid</span>
                      <span className="text-2xl font-extrabold text-[#c9a96e]">
                        ₹{confirmedBooking.payment.totalAmount.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Status pill */}
                  <div className="mb-6">
                    <span className="inline-flex items-center gap-1.5 bg-green-50 border border-green-200 rounded-full px-4.5 py-2 text-[13px] font-semibold text-green-600">
                      <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                      Payment Status: Confirmed
                    </span>
                  </div>

                  {/* Done button */}
                  <button
                    onClick={closeModal}
                    className="w-full py-3.5 bg-[#1a1a1a] border-none rounded-lg text-white text-sm font-bold tracking-[2px] uppercase cursor-pointer font-sans transition-colors duration-200 hover:bg-[#c9a96e]"
                  >
                    ✓ Done
                  </button>
                </div>
              </div>

            ) : (
              /* ========== BOOKING FORM —  ========== */
              <form onSubmit={handleSubmit} className="w-full flex flex-col">

                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                  <div>
                    <h2 className="text-lg font-bold text-[#1a1a1a]">Book Your Stay</h2>
                    <p className="text-sm text-gray-500">{bookingHotel.name} · ₹{bookingHotel.price}/night</p>
                  </div>
                  <button type="button" onClick={closeModal}
                    className="text-gray-400 hover:text-gray-700 text-xl leading-none">
                    ✕
                  </button>
                </div>

                <div className="px-6 py-5 space-y-4 flex flex-col">

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm text-gray-600 block mb-1">First Name</label>
                      <input type="text" placeholder="First Name" value={form.firstName}
                        onChange={e => { setForm({ ...form, firstName: e.target.value }); setErrors({ ...errors, firstName: "" }) }}
                        className={`w-full h-12 px-4 border rounded-md text-sm outline-none bg-white focus:border-[#1a1a1a] ${errors.firstName ? "border-red-400" : "border-gray-300"}`} />
                      {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                    </div>
                    <div>
                      <label className="text-sm text-gray-600 block mb-1">Last Name</label>
                      <input type="text" placeholder="Last Name" value={form.lastName}
                        onChange={e => { setForm({ ...form, lastName: e.target.value }); setErrors({ ...errors, lastName: "" }) }}
                        className={`w-full h-12 px-4 border rounded-md text-sm outline-none bg-white focus:border-[#1a1a1a] ${errors.lastName ? "border-red-400" : "border-gray-300"}`} />
                      {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 block mb-1">Email</label>
                    <input type="email" placeholder="you@example.com" value={form.email}
                      readOnly
                      title="Ye aapke login gmail se auto-fill hai, isse change nahi kiya ja sakta"
                      onChange={e => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: "" }) }}
                      className={`w-full h-12 px-4 border rounded-md text-sm outline-none bg-gray-100 text-gray-600 cursor-not-allowed focus:border-[#1a1a1a] ${errors.email ? "border-red-400" : "border-gray-300"}`} />
                    <p className="text-gray-400 text-xs mt-1">🔒 </p>
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 block mb-1">Phone</label>
                    <input type="tel" placeholder="10-digit mobile number" value={form.phone} maxLength={10}
                      onChange={e => { setForm({ ...form, phone: e.target.value.replace(/\D/, "") }); setErrors({ ...errors, phone: "" }) }}
                      className={`w-full h-12 px-4 border rounded-md text-sm outline-none bg-white focus:border-[#1a1a1a] ${errors.phone ? "border-red-400" : "border-gray-300"}`} />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 block mb-1">Room Type</label>
                    <select value={form.roomType}
                      onChange={e => { setForm({ ...form, roomType: e.target.value }); setErrors({ ...errors, roomType: "" }) }}
                      className={`w-full h-12 px-4 border rounded-md text-sm outline-none bg-white focus:border-[#1a1a1a] ${errors.roomType ? "border-red-400" : "border-gray-300"}`}>
                      {roomTypes.map(rt => <option key={rt.value} value={rt.value}>{rt.label}</option>)}
                    </select>
                    {errors.roomType && <p className="text-red-500 text-xs mt-1">{errors.roomType}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm text-gray-600 block mb-1">Check-In</label>
                      <input type="date" value={form.checkIn}
                        onChange={e => { setForm({ ...form, checkIn: e.target.value }); setErrors({ ...errors, checkIn: "" }) }}
                        className={`w-full h-12 px-4 border rounded-md text-sm outline-none bg-white focus:border-[#1a1a1a] ${errors.checkIn ? "border-red-400" : "border-gray-300"}`} />
                      {errors.checkIn && <p className="text-red-500 text-xs mt-1">{errors.checkIn}</p>}
                    </div>
                    <div>
                      <label className="text-sm text-gray-600 block mb-1">Check-Out</label>
                      <input type="date" value={form.checkOut}
                        onChange={e => { setForm({ ...form, checkOut: e.target.value }); setErrors({ ...errors, checkOut: "" }) }}
                        className={`w-full h-12 px-4 border rounded-md text-sm outline-none bg-white focus:border-[#1a1a1a] ${errors.checkOut ? "border-red-400" : "border-gray-300"}`} />
                      {errors.checkOut && <p className="text-red-500 text-xs mt-1">{errors.checkOut}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm text-gray-600 block mb-1">Guests</label>
                      <select value={form.guests}
                        onChange={e => setForm({ ...form, guests: e.target.value })}
                        className="w-full h-12 px-4 border border-gray-300 rounded-md text-sm outline-none bg-white focus:border-[#1a1a1a]">
                        {Array.from({ length: 10 }, (_, i) => i + 1).map(n => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600 block mb-1">Payment</label>
                      <select value={form.payment}
                        onChange={e => setForm({ ...form, payment: e.target.value })}
                        className="w-full h-12 px-4 border border-gray-300 rounded-md text-sm outline-none bg-white focus:border-[#1a1a1a]">
                        <option value="credit_card">Credit Card</option>
                        <option value="debit_card">Debit Card</option>
                        <option value="upi">UPI</option>
                        <option value="net_banking">Net Banking</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4 pt-2">
                    {nights > 0 && (
                      <div className="flex justify-between items-center bg-gray-50 rounded-md px-4 py-3 text-sm">
                        <span className="text-gray-600">{nights} night{nights > 1 ? "s" : ""} × ₹{bookingHotel.price}</span>
                        <span className="font-bold text-[#1a1a1a]">₹{totalPrice.toLocaleString()}</span>
                      </div>
                    )}

                    <button type="submit" disabled={submitting}
                      className={`w-full h-11 rounded-md text-white text-sm font-semibold transition-colors ${submitting ? "bg-gray-400 cursor-not-allowed" : "bg-[#1a1a1a] hover:bg-[#c9a96e] cursor-pointer"}`}
                    >
                      {submitting ? "Booking..." : "Book Now"}
                    </button>
                  </div>
                </div>
              </form>
            )}

          </div>
        </div>
      )}
    </>
  )
}

export default Hotelsurch