import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaWifi, FaTv, FaSnowflake, FaParking, FaSwimmingPool,
  FaCoffee, FaBath, FaConciergeBell, FaStar, FaArrowRight,
  FaMapMarkerAlt,
} from "react-icons/fa";

const hotels = [
  // ====================================== BHOPAL =========================================================================
  {
    id: 1,
    city: "Bhopal",
    name: "Jehan Numa Palace",
    type: "Heritage",
    price: 6999,
    rating: 4.8,
    reviews: 312,
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    description: "A regal heritage palace hotel in the heart of Bhopal offering royal suites, lush gardens and world-class dining.",
    facilities: ["WiFi", "Pool", "AC", "TV", "Bath", "Concierge"],
  },
  {
    id: 2,
    city: "Bhopal",
    name: "Courtyard by Marriott",
    type: "Business",
    price: 4499,
    rating: 4.5,
    reviews: 198,
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
    description: "Modern business hotel near MP Nagar with premium rooms, rooftop pool and excellent conference facilities.",
    facilities: ["WiFi", "Pool", "AC", "TV", "Coffee", "Parking"],
  },
  // ===== MUMBAI =====
  {
    id: 3,
    city: "Mumbai",
    name: "Taj Mahal Palace",
    type: "Luxury",
    price: 24999,
    rating: 5.0,
    reviews: 841,
    img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
    description: "Iconic 5-star hotel overlooking the Gateway of India. Experience legendary Taj hospitality and breathtaking sea views.",
    facilities: ["WiFi", "Pool", "AC", "TV", "Bath", "Concierge", "Parking"],
  },
  {
    id: 4,
    city: "Mumbai",
    name: "The Oberoi Mumbai",
    type: "Suite",
    price: 18999,
    rating: 4.9,
    reviews: 560,
    img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    description: "Luxury hotel in Nariman Point with stunning Arabian Sea views, award-winning restaurants and a world-class spa.",
    facilities: ["WiFi", "Pool", "AC", "TV", "Bath", "Concierge"],
  },
  // ===== DELHI =====
  {
    id: 5,
    city: "Delhi",
    name: "The Imperial New Delhi",
    type: "Heritage",
    price: 15999,
    rating: 4.9,
    reviews: 720,
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427",
    description: "A grand colonial landmark hotel on Janpath, New Delhi — renowned for its art collection, heritage rooms and timeless elegance.",
    facilities: ["WiFi", "Pool", "AC", "TV", "Bath", "Concierge", "Parking"],
  },
  {
    id: 6,
    city: "Delhi",
    name: "Hyatt Regency Delhi",
    type: "Business",
    price: 9499,
    rating: 4.6,
    reviews: 415,
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304",
    description: "Contemporary luxury in the diplomatic enclave of Delhi with rooftop dining, multiple pools and spacious business suites.",
    facilities: ["WiFi", "Pool", "AC", "TV", "Coffee", "Concierge", "Parking"],
  },
  // ===== INDORE =====
  {
    id: 7,
    city: "Indore",
    name: "Sayaji Hotel Indore",
    type: "Luxury",
    price: 5499,
    rating: 4.7,
    reviews: 284,
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    description: "Indore's premier 5-star hotel offering lavish rooms, rooftop infinity pool and the famous Kebab-e-Rozana restaurant.",
    facilities: ["WiFi", "Pool", "AC", "TV", "Bath", "Concierge", "Parking"],
  },
  {
    id: 8,
    city: "Indore",
    name: "Radisson Blu Indore",
    type: "Business",
    price: 3999,
    rating: 4.4,
    reviews: 173,
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
    description: "Smart business hotel near Vijay Nagar with all-day dining, modern conference rooms and comfortable superior rooms.",
    facilities: ["WiFi", "AC", "TV", "Coffee", "Bath", "Parking"],
  },
];

const facilityIcons = {
  WiFi:      { icon: <FaWifi />,         label: "Free WiFi" },
  AC:        { icon: <FaSnowflake />,     label: "Air Conditioning" },
  TV:        { icon: <FaTv />,            label: "Smart TV" },
  Pool:      { icon: <FaSwimmingPool />,  label: "Pool Access" },
  Coffee:    { icon: <FaCoffee />,        label: "Coffee Maker" },
  Bath:      { icon: <FaBath />,          label: "Bathtub" },
  Concierge: { icon: <FaConciergeBell />, label: "Concierge" },
  Parking:   { icon: <FaParking />,       label: "Free Parking" },
};

const cityColors = {
  Bhopal:  { bg: "#fff8e1", color: "#b8860b", dot: "#f59e0b" },
  Mumbai:  { bg: "#ede9fe", color: "#6d28d9", dot: "#7c3aed" },
  Delhi:   { bg: "#fee2e2", color: "#b91c1c", dot: "#ef4444" },
  Indore:  { bg: "#d1fae5", color: "#065f46", dot: "#10b981" },
};

const cities = ["All", "Bhopal", "Mumbai", "Delhi", "Indore"];

const RoomsPage = () => {
  const navigate = useNavigate();
  const [activeCity, setActiveCity] = useState("All");
  const [maxPrice, setMaxPrice] = useState(25000);

  const filtered = hotels.filter((h) => {
    const cityMatch = activeCity === "All" || h.city === activeCity;
    const priceMatch = h.price <= maxPrice;
    return cityMatch && priceMatch;
  });

  const handleBook = (hotel) => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      alert("Please login first to book a room!");
      navigate("/login");
      return;
    }
    // FIX: "/booking/:id" route App.jsx me exist nahi karta tha (404/blank page error).
    // Actual booking flow Hotelsurch.jsx me hai, jo city ke basis par chalta hai —
    // isliye us hotel ki city ke hotels page par bhej rahe hain.
    navigate(`/hotels/${hotel.city.toLowerCase()}`);
  };

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#faf9f7", minHeight: "100vh" }}>

      {/* HERO */}
      <div style={{
        position: "relative", height: "340px",
        backgroundImage: "url(https://images.unsplash.com/photo-1542314831-068cd1dbfeeb)",
        backgroundSize: "cover", backgroundPosition: "center",
        display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column",
      }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(10,10,10,0.6)" }} />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-5 left-5 z-10 border border-[#c9a96e]/40 text-[#c9a96e] px-4 py-1.5 rounded text-xs bg-black/30 backdrop-blur hover:bg-[#c9a96e] hover:text-black transition"
        >
          ← Back
        </button>
        <div style={{ position: "relative", zIndex: 1, textAlign: "center", color: "white" }}>
          <p style={{ letterSpacing: "5px", fontSize: "12px", color: "#c9a96e", marginBottom: "12px", fontFamily: "sans-serif", textTransform: "uppercase" }}>
            Nexus Hotel & Resort
          </p>
          <h1 style={{ fontSize: "50px", fontWeight: "bold", marginBottom: "12px", lineHeight: 1.1 }}>
            Explore Hotels Across India
          </h1>
          <p style={{ color: "#ccc", fontSize: "15px", fontFamily: "sans-serif" }}>
            Bhopal · Mumbai · Delhi · Indore
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginTop: "16px" }}>
            <div style={{ width: "50px", height: "1px", background: "#c9a96e" }} />
            <span style={{ color: "#c9a96e", fontSize: "18px" }}>✦</span>
            <div style={{ width: "50px", height: "1px", background: "#c9a96e" }} />
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div style={{ background: "#1a1a1a", padding: "18px 40px", position: "sticky", top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>

          {/* City Tabs */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => setActiveCity(city)}
                style={{
                  padding: "8px 22px", fontSize: "12px", fontFamily: "sans-serif",
                  letterSpacing: "2px", textTransform: "uppercase", fontWeight: "600",
                  cursor: "pointer", border: "1px solid", transition: "all 0.25s",
                  background: activeCity === city ? "#c9a96e" : "transparent",
                  color: activeCity === city ? "#1a1a1a" : "#c9a96e",
                  borderColor: "#c9a96e", borderRadius: "0",
                }}
              >
                {city}
              </button>
            ))}
          </div>

          {/* Price Slider */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ color: "#999", fontSize: "12px", fontFamily: "sans-serif", letterSpacing: "1px", textTransform: "uppercase" }}>Budget</span>
            <input
              type="range" min={3000} max={25000} step={500}
              value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: "130px", accentColor: "#c9a96e" }}
            />
            <span style={{ color: "#c9a96e", fontSize: "14px", fontFamily: "sans-serif", fontWeight: "700", minWidth: "90px" }}>
              ₹{maxPrice.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* HOTELS LIST */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "60px 24px" }}>

        <p style={{ fontFamily: "sans-serif", fontSize: "13px", color: "#999", marginBottom: "40px", letterSpacing: "1px" }}>
          SHOWING {filtered.length} OF {hotels.length} HOTELS
        </p>

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#bbb" }}>
            <p style={{ fontSize: "48px" }}>🏨</p>
            <p style={{ fontSize: "20px", marginTop: "12px", fontFamily: "sans-serif" }}>No hotels found</p>
            <p style={{ fontSize: "13px", marginTop: "6px", fontFamily: "sans-serif" }}>Try adjusting your filters</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            {filtered.map((hotel, index) => {
              const cc = cityColors[hotel.city];
              return (
                <div
                  key={hotel.id}
                  style={{
                    display: "flex",
                    flexDirection: index % 2 === 0 ? "row" : "row-reverse",
                    background: "white",
                    boxShadow: "0 4px 40px rgba(0,0,0,0.08)",
                    overflow: "hidden", borderRadius: "2px", minHeight: "320px",
                  }}
                >
                  {/* Image */}
                  <div style={{ position: "relative", width: "45%", flexShrink: 0 }}>
                    <img src={hotel.img} alt={hotel.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    {/* City Badge */}
                    <div style={{
                      position: "absolute", bottom: "16px", left: "16px",
                      background: "rgba(201,169,110,0.92)", color: "#1a1a1a",
                      padding: "6px 14px", fontSize: "11px", fontFamily: "sans-serif",
                      fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase",
                    }}>
                      {hotel.type}
                    </div>
                    {/* City Tag top-right */}
                    <div style={{
                      position: "absolute", top: "14px", right: "14px",
                      background: cc.bg, color: cc.color,
                      padding: "5px 12px", fontSize: "11px", fontFamily: "sans-serif",
                      fontWeight: "700", borderRadius: "20px",
                      display: "flex", alignItems: "center", gap: "5px",
                    }}>
                      <FaMapMarkerAlt style={{ fontSize: "10px" }} /> {hotel.city}
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1, padding: "40px 44px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      {/* Stars */}
                      <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "12px" }}>
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} style={{ fontSize: "12px", color: i < Math.floor(hotel.rating) ? "#c9a96e" : "#ddd" }} />
                        ))}
                        <span style={{ fontSize: "12px", color: "#999", fontFamily: "sans-serif", marginLeft: "6px" }}>
                          {hotel.rating} ({hotel.reviews} reviews)
                        </span>
                      </div>

                      {/* Name */}
                      <h2 style={{ fontSize: "28px", fontWeight: "bold", color: "#1a1a1a", marginBottom: "6px" }}>
                        {hotel.name}
                      </h2>

                      {/* Location line */}
                      <p style={{ fontSize: "12px", color: "#c9a96e", fontFamily: "sans-serif", letterSpacing: "2px", marginBottom: "14px", textTransform: "uppercase" }}>
                        📍 {hotel.city}, India · Per Night
                      </p>

                      {/* Divider */}
                      <div style={{ width: "40px", height: "1px", background: "#c9a96e", marginBottom: "16px" }} />

                      {/* Description */}
                      <p style={{ color: "#666", fontSize: "15px", lineHeight: "1.8", fontFamily: "sans-serif", marginBottom: "24px" }}>
                        {hotel.description}
                      </p>

                      {/* Facilities */}
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "32px" }}>
                        {hotel.facilities.map((f) => (
                          <div key={f} style={{
                            display: "flex", alignItems: "center", gap: "6px",
                            fontSize: "12px", color: "#555", fontFamily: "sans-serif",
                            background: "#faf9f7", border: "1px solid #e8e4dd",
                            padding: "6px 12px", borderRadius: "2px",
                          }}>
                            <span style={{ color: "#c9a96e" }}>{facilityIcons[f]?.icon}</span>
                            {facilityIcons[f]?.label}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Price + Book */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #f0ece6", paddingTop: "24px" }}>
                      <div>
                        <p style={{ fontSize: "12px", color: "#999", fontFamily: "sans-serif", letterSpacing: "1px", marginBottom: "2px" }}>STARTING FROM</p>
                        <p style={{ fontSize: "32px", fontWeight: "bold", color: "#1a1a1a" }}>
                          ₹{hotel.price.toLocaleString()}
                          <span style={{ fontSize: "14px", color: "#999", fontWeight: "normal", fontFamily: "sans-serif" }}> /night</span>
                        </p>
                      </div>
                      <button
                        onClick={() => handleBook(hotel)}
                        style={{
                          display: "flex", alignItems: "center", gap: "10px",
                          background: "#1a1a1a", color: "white", border: "none",
                          padding: "14px 28px", fontSize: "12px", fontFamily: "sans-serif",
                          letterSpacing: "2px", textTransform: "uppercase", fontWeight: "600",
                          cursor: "pointer", transition: "background 0.2s",
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = "#c9a96e"}
                        onMouseLeave={e => e.currentTarget.style.background = "#1a1a1a"}
                      >
                        Book Now <FaArrowRight style={{ fontSize: "11px" }} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div style={{ background: "#1a1a1a", padding: "32px", textAlign: "center" }}>
        <p style={{ color: "#c9a96e", fontSize: "12px", letterSpacing: "3px", fontFamily: "sans-serif" }}>
          ✦ NEXUS HOTEL & RESORT — BHOPAL · MUMBAI · DELHI · INDORE ✦
        </p>
      </div>
    </div>
  );
};

export default RoomsPage;