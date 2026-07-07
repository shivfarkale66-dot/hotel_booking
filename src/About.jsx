import React from "react";
import { useNavigate } from "react-router-dom";
import { FaAward, FaUsers, FaGlobeAsia, FaHeart } from "react-icons/fa";

function About() {
  const navigate = useNavigate()

  const stats = [
    { icon: <FaAward />, value: "15+", label: "Years of Excellence" },
    { icon: <FaUsers />, value: "50,000+", label: "Happy Guests" },
    { icon: <FaGlobeAsia />, value: "5", label: "Cities Across India" },
    { icon: <FaHeart />, value: "4.7★", label: "Average Rating" },
  ]

  const team = [
    { name: "Deluxe Rooms", desc: "Spacious, elegant rooms designed for comfort with modern amenities." },
    { name: "Premium Suites", desc: "Luxurious suites offering panoramic views and exclusive services." },
    { name: "Family Rooms", desc: "Perfectly designed for families with extra space and facilities." },
  ]

  return (
    <div style={{ fontFamily: "sans-serif", background: "#faf9f7", minHeight: "100vh" }}>
      {/*<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<     Top bar    >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> */}
      <div
        style={{
          background: "linear-gradient(90deg,#060d1a,#0d1a2d)",
          padding: "16px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center", }}  >
        <span style={{ color: "#c9a96e", fontFamily: "Georgia,serif", fontSize: "18px", letterSpacing: "4px" }}>
          NEXUS · ABOUT US
        </span>
        <button
          onClick={() => navigate(-1)}
          className="border border-[#1a2a40] text-[#c9a96e] px-4 py-1.5 rounded text-xs bg-transparent hover:bg-[#1a2a40] transition" >
          ←- Back
        </button>
      </div>

      {/*  <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<        Hero   >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> */}
      <div
        style={{
          position: "relative",
          height: "340px",
          backgroundImage:
            "url(https://images.unsplash.com/photo-1566073771259-6a8506099945)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",  }}  >
        <div style={{ position: "absolute", inset: 0, background: "rgba(6,13,26,0.65)" }} />
        <div style={{ position: "relative", zIndex: 1, textAlign: "center", color: "white", padding: "0 20px" }}>
          <p
            style={{
              letterSpacing: "5px",
              fontSize: "12px",
              color: "#c9a96e",
              marginBottom: "12px",
              textTransform: "uppercase",  }}  >
            Nexus Hotel & Resort
          </p>
          <h1 style={{ fontSize: "44px", fontWeight: "bold", marginBottom: "10px", fontFamily: "'Playfair Display', Georgia, serif" }}>
            Our Story, Our Promise
          </h1>
          <p style={{ maxWidth: "560px", margin: "0 auto", color: "#e2e8f0", fontSize: "15px" }}>
            Where luxury meets warmth, and every stay becomes a memory worth keeping.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "50px 20px" }}>
        {/*   <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<     Intro     >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>*/}
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h2 style={{ fontSize: "28px", color: "#1a1a1a", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: "16px" }}>
            Welcome to Nexus
          </h2>
          <p style={{ color: "#64748b", fontSize: "15px", lineHeight: "1.8", maxWidth: "720px", margin: "0 auto" }}>
            Nexus Hotel & Resort ki shuruaat ek simple vision ke saath hui thi — har guest ko
            ghar jaisa comfort aur world-class hospitality dena. Bhopal, Indore, Mumbai, Delhi
            aur Jabalpur jaise shehron mein hamare hotels aapko luxury, safety aur behtareen
            service ka anubhav dete hain. Chahe business trip ho ya family vacation, Nexus mein
            har booking apke liye special banayi jaati hai.
          </p>
        </div>

        {/*   <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<   Stats     >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>*/}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            marginBottom: "60px",
          }} >
          {stats.map((s) => (
            <div
              key={s.label}
              style={{
                background: "white",
                borderRadius: "14px",
                padding: "26px 16px",
                textAlign: "center",
                border: "1px solid #e2e8f0",
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
              }}  >
              <div style={{ fontSize: "26px", color: "#c9a96e", marginBottom: "10px" }}>{s.icon}</div>
              <p style={{ fontSize: "22px", fontWeight: 700, color: "#1a1a1a", margin: 0 }}>{s.value}</p>
              <p style={{ fontSize: "12px", color: "#64748b", margin: "4px 0 0" }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<   Mission / Vision     >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
            marginBottom: "60px",
          }} >
          <div
            style={{
              background: "#1a1a1a",
              color: "white",
              borderRadius: "14px",
              padding: "30px",
            }}  >
            <p style={{ color: "#c9a96e", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "12px", fontWeight: 700 }}>
              Our Mission
            </p>
            <p style={{ fontSize: "14px", lineHeight: "1.8", color: "#e2e8f0" }}>
              Har guest ko exceptional hospitality, comfort aur seamless booking experience
              dena — chahe wo hamari website se book karein ya directly hotel par visit karein.
            </p>
          </div>
          <div
            style={{
              background: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "14px",
              padding: "30px", }} >
            <p style={{ color: "#c9a96e", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "12px", fontWeight: 700 }}>
              Our Vision
            </p>
            <p style={{ fontSize: "14px", lineHeight: "1.8", color: "#475569" }}>
              India ka sabse trusted aur guest-friendly hotel booking platform banana, jahan
              transparency, safety aur luxury ek saath milte hain.
            </p>
          </div>
        </div>

        {/*  <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Room Types >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> */}
        <div style={{ marginBottom: "40px" }}>
          <h3 style={{ textAlign: "center", fontSize: "22px", color: "#1a1a1a", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: "24px" }}>
            What We Offer
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {team.map((t) => (
              <div  key={t.name}
                style={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "14px",
                  padding: "24px",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.05)", }} >
                <h4 style={{ fontSize: "16px", color: "#1a1a1a", marginBottom: "8px" }}>{t.name}</h4>
                <p style={{ fontSize: "13px", color: "#64748b", lineHeight: "1.6" }}>{t.desc}</p>
              </div>
              ))}
          </div>
        </div>

        {/* //////////////////////////////////////////   CTA //////////////////////////////////////////////////////////////*/}
        <div style={{ textAlign: "center" }}>
          <button   onClick={() => navigate("/rooms")}   style={{ background: "#1a1a1a", color: "white", border: "none",  padding: "14px 36px", borderRadius: "8px", fontSize: "14px",fontWeight: 700,    cursor: "pointer",  }}   >  Explore Our Rooms </button>
        </div>
      </div>
    </div>
  );
}

export default About;