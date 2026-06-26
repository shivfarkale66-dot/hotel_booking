import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaWifi, FaTv, FaSnowflake, FaParking, FaSwimmingPool,
  FaCoffee, FaBath, FaConciergeBell, FaStar, FaArrowRight,
} from "react-icons/fa";

const rooms = [
  {
    id: 1,
    type: "Deluxe",
    name: "Deluxe Room",
    price: 2999,
    rating: 4.5,
    reviews: 128,
    size: "32 m²",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    description: "Spacious deluxe room with modern amenities and stunning city view. Perfect for a relaxing getaway.",
    facilities: ["WiFi", "AC", "TV", "Coffee", "Bath"],
  },
  {
    id: 2,
    type: "Suite",
    name: "Premium Suite",
    price: 5999,
    rating: 4.8,
    reviews: 94,
    size: "56 m²",
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
    description: "Luxurious suite with panoramic views, premium furnishings and exclusive services.",
    facilities: ["WiFi", "AC", "TV", "Pool", "Bath", "Concierge"],
  },
  {
    id: 3,
    type: "Family",
    name: "Family Room",
    price: 4499,
    rating: 4.6,
    reviews: 76,
    size: "48 m²",
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427",
    description: "Thoughtfully designed for families with extra space, cozy beds and kid-friendly setup.",
    facilities: ["WiFi", "AC", "TV", "Parking", "Coffee"],
  },
  {
    id: 4,
    type: "Luxury",
    name: "Luxury Suite",
    price: 9999,
    rating: 5.0,
    reviews: 52,
    size: "88 m²",
    img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
    description: "World-class luxury suite with butler service, private pool and breathtaking views.",
    facilities: ["WiFi", "AC", "TV", "Pool", "Bath", "Concierge", "Parking"],
  },
  {
    id: 5,
    type: "Deluxe",
    name: "Deluxe King Room",
    price: 3499,
    rating: 4.4,
    reviews: 103,
    size: "38 m²",
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304",
    description: "King-size bed with elegant decor, soft lighting and serene garden view.",
    facilities: ["WiFi", "AC", "TV", "Coffee", "Bath"],
  },
  {
    id: 6,
    type: "Suite",
    name: "Executive Suite",
    price: 7499,
    rating: 4.9,
    reviews: 61,
    size: "64 m²",
    img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    description: "Tailored for business travelers with a dedicated work desk and premium connectivity.",
    facilities: ["WiFi", "AC", "TV", "Coffee", "Concierge", "Bath"],
  },
];

const facilityIcons = {
  WiFi:      { icon: <FaWifi />,          label: "Free WiFi" },
  AC:        { icon: <FaSnowflake />,      label: "Air Conditioning" },
  TV:        { icon: <FaTv />,             label: "Smart TV" },
  Pool:      { icon: <FaSwimmingPool />,   label: "Pool Access" },
  Coffee:    { icon: <FaCoffee />,         label: "Coffee Maker" },
  Bath:      { icon: <FaBath />,           label: "Bathtub" },
  Concierge: { icon: <FaConciergeBell />,  label: "Concierge" },
  Parking:   { icon: <FaParking />,        label: "Free Parking" },
};

const typeColors = {
  Deluxe:  "bg-amber-100 text-amber-700",
  Suite:   "bg-purple-100 text-purple-700",
  Family:  "bg-green-100 text-green-700",
  Luxury:  "bg-rose-100 text-rose-700",
};

const RoomsPage = () => {
  const navigate = useNavigate();
  const [activeType, setActiveType] = useState("All");
  const [maxPrice, setMaxPrice] = useState(10000);

  const types = ["All", "Deluxe", "Suite", "Family", "Luxury"];

  const filtered = rooms.filter((room) => {
    const typeMatch = activeType === "All" || room.type === activeType;
    const priceMatch = room.price <= maxPrice;
    return typeMatch && priceMatch;
  });

  const handleBook = (room) => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      alert("Please login first to book a room!");
      navigate("/login");
      return;
    }
    navigate(`/booking/${room.id}`);
  };

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#faf9f7", minHeight: "100vh" }}>

      {/* ===== HERO ===== */}
      <div
        style={{
          position: "relative",
          height: "340px",
          backgroundImage: "url(https://images.unsplash.com/photo-1542314831-068cd1dbfeeb)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "rgba(10,10,10,0.55)" }} />
        <div style={{ position: "relative", zIndex: 1, textAlign: "center", color: "white" }}>
          <p style={{ letterSpacing: "5px", fontSize: "12px", color: "#c9a96e", marginBottom: "12px", fontFamily: "sans-serif", textTransform: "uppercase" }}>
            Nexus Hotel & Resort
          </p>
          <h1 style={{ fontSize: "52px", fontWeight: "bold", marginBottom: "12px", lineHeight: 1.1 }}>
            Rooms & Suites
          </h1>
          <p style={{ color: "#ccc", fontSize: "16px", fontFamily: "sans-serif" }}>
            Handcrafted for comfort, designed for luxury
          </p>
          {/* Decorative line */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginTop: "16px" }}>
            <div style={{ width: "50px", height: "1px", background: "#c9a96e" }} />
            <span style={{ color: "#c9a96e", fontSize: "18px" }}>✦</span>
            <div style={{ width: "50px", height: "1px", background: "#c9a96e" }} />
          </div>
        </div>
      </div>

      {/* ===== FILTERS ===== */}
      <div style={{ background: "#1a1a1a", padding: "18px 40px", position: "sticky", top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>

          {/* Type Tabs */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                style={{
                  padding: "8px 22px",
                  borderRadius: "0",
                  fontSize: "12px",
                  fontFamily: "sans-serif",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  fontWeight: "600",
                  cursor: "pointer",
                  border: "1px solid",
                  transition: "all 0.25s",
                  background: activeType === type ? "#c9a96e" : "transparent",
                  color: activeType === type ? "#1a1a1a" : "#c9a96e",
                  borderColor: "#c9a96e",
                }}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Price Slider */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ color: "#999", fontSize: "12px", fontFamily: "sans-serif", letterSpacing: "1px", textTransform: "uppercase" }}>
              Budget
            </span>
            <input
              type="range"
              min={2000}
              max={10000}
              step={500}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: "130px", accentColor: "#c9a96e" }}
            />
            <span style={{ color: "#c9a96e", fontSize: "14px", fontFamily: "sans-serif", fontWeight: "700", minWidth: "75px" }}>
              ₹{maxPrice.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* ===== ROOMS ===== */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "60px 24px" }}>

        {/* Count */}
        <p style={{ fontFamily: "sans-serif", fontSize: "13px", color: "#999", marginBottom: "40px", letterSpacing: "1px" }}>
          SHOWING {filtered.length} OF {rooms.length} ROOMS
        </p>

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#bbb" }}>
            <p style={{ fontSize: "48px" }}>🏨</p>
            <p style={{ fontSize: "20px", marginTop: "12px", fontFamily: "sans-serif" }}>No rooms available</p>
            <p style={{ fontSize: "13px", marginTop: "6px", fontFamily: "sans-serif" }}>Try adjusting your filters</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            {filtered.map((room, index) => (
              <div
                key={room.id}
                style={{
                  display: "flex",
                  flexDirection: index % 2 === 0 ? "row" : "row-reverse",
                  background: "white",
                  boxShadow: "0 4px 40px rgba(0,0,0,0.08)",
                  overflow: "hidden",
                  borderRadius: "2px",
                  minHeight: "320px",
                }}
              >
                {/* Image */}
                <div style={{ position: "relative", width: "45%", flexShrink: 0 }}>
                  <img
                    src={room.img}
                    alt={room.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                  {/* Gold overlay on hover handled via inline */}
                  <div style={{
                    position: "absolute",
                    bottom: "16px",
                    left: "16px",
                    background: "rgba(201,169,110,0.92)",
                    color: "#1a1a1a",
                    padding: "6px 14px",
                    fontSize: "11px",
                    fontFamily: "sans-serif",
                    fontWeight: "700",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                  }}>
                    {room.type}
                  </div>
                </div>

                {/* Content */}
                <div style={{ flex: 1, padding: "40px 44px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    {/* Stars */}
                    <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "12px" }}>
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          style={{
                            fontSize: "12px",
                            color: i < Math.floor(room.rating) ? "#c9a96e" : "#ddd",
                          }}
                        />
                      ))}
                      <span style={{ fontSize: "12px", color: "#999", fontFamily: "sans-serif", marginLeft: "6px" }}>
                        {room.rating} ({room.reviews} reviews)
                      </span>
                    </div>

                    {/* Title */}
                    <h2 style={{ fontSize: "28px", fontWeight: "bold", color: "#1a1a1a", marginBottom: "8px" }}>
                      {room.name}
                    </h2>

                    {/* Size */}
                    <p style={{ fontSize: "12px", color: "#c9a96e", fontFamily: "sans-serif", letterSpacing: "2px", marginBottom: "14px", textTransform: "uppercase" }}>
                      {room.size} · Per Night
                    </p>

                    {/* Divider */}
                    <div style={{ width: "40px", height: "1px", background: "#c9a96e", marginBottom: "16px" }} />

                    {/* Description */}
                    <p style={{ color: "#666", fontSize: "15px", lineHeight: "1.8", fontFamily: "sans-serif", marginBottom: "24px" }}>
                      {room.description}
                    </p>

                    {/* Facilities */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "32px" }}>
                      {room.facilities.map((f) => (
                        <div
                          key={f}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            fontSize: "12px",
                            color: "#555",
                            fontFamily: "sans-serif",
                            background: "#faf9f7",
                            border: "1px solid #e8e4dd",
                            padding: "6px 12px",
                            borderRadius: "2px",
                          }}
                        >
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
                        ₹{room.price.toLocaleString()}
                        <span style={{ fontSize: "14px", color: "#999", fontWeight: "normal", fontFamily: "sans-serif" }}> /night</span>
                      </p>
                    </div>
                    <button
                      onClick={() => handleBook(room)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        background: "#1a1a1a",
                        color: "white",
                        border: "none",
                        padding: "14px 28px",
                        fontSize: "12px",
                        fontFamily: "sans-serif",
                        letterSpacing: "2px",
                        textTransform: "uppercase",
                        fontWeight: "600",
                        cursor: "pointer",
                        transition: "background 0.2s",
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = "#c9a96e"}
                      onMouseLeave={e => e.currentTarget.style.background = "#1a1a1a"}
                    >
                      Reserve Now <FaArrowRight style={{ fontSize: "11px" }} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ===== FOOTER STRIP ===== */}
      <div style={{ background: "#1a1a1a", padding: "32px", textAlign: "center" }}>
        <p style={{ color: "#c9a96e", fontSize: "12px", letterSpacing: "3px", fontFamily: "sans-serif" }}>
          ✦ NEXUS HOTEL & RESORT — BHOPAL ✦
        </p>
      </div>
    </div>
  );
};

export default RoomsPage;