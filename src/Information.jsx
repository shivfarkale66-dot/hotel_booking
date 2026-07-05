import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaWifi, FaSwimmingPool, FaUtensils, FaSpa, FaParking,
  FaClock, FaConciergeBell, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt,
  FaChevronDown,
} from "react-icons/fa";
import { useLanguage } from "./LanguageContext";

const amenities = [
  { icon: <FaWifi />, title: "Free WiFi", desc: "High-speed internet across all rooms and common areas." },
  { icon: <FaSwimmingPool />, title: "Swimming Pool", desc: "Open 6 AM – 9 PM, towels provided at the poolside desk." },
  { icon: <FaUtensils />, title: "Restaurant & Bar", desc: "Multi-cuisine dining, breakfast included with most bookings." },
  { icon: <FaSpa />, title: "Spa & Wellness", desc: "Book a session at the front desk, advance booking recommended." },
  { icon: <FaParking />, title: "Free Parking", desc: "Secure, on-site parking available for all guests." },
  { icon: <FaConciergeBell />, title: "24x7 Concierge", desc: "Front desk and room service available round the clock." },
];

const policies = [
  { title: "Check-In / Check-Out", desc: "Check-in from 12:00 PM, check-out by 11:00 AM. Early check-in/late check-out subject to availability." },
  { title: "Cancellation Policy", desc: "Free cancellation up to 24 hours before check-in. Cancellations after that may attract a one-night charge." },
  { title: "ID Requirements", desc: "A valid government-issued photo ID is mandatory for all guests at check-in." },
  { title: "Payment", desc: "Bookings can be paid via credit/debit card, UPI, or net banking at the time of booking." },
  { title: "Children & Extra Beds", desc: "Children below 5 years stay free. Extra bed charges apply for additional guests beyond room capacity." },
  { title: "Pets", desc: "Pets are allowed only at select properties — please confirm with the hotel before booking." },
];

const faqs = [
  { q: "Can I modify or cancel my booking?", a: "Yes, go to My Dashboard → find your booking → Edit or Cancel Booking." },
  { q: "How do I know my booking is confirmed?", a: "You'll see a Booking ID and a 'Confirmed' status immediately after payment, also visible in My Dashboard." },
  { q: "Is my booking linked to my account?", a: "Yes, every booking is tied to the gmail you're logged in with, so only you can view or manage it." },
  { q: "Do you offer refunds?", a: "Refunds follow our cancellation policy — cancel at least 24 hours before check-in for a full refund." },
  { q: "How can I reach hotel support?", a: "Use the Feedback page to send us a message, or call our helpline listed below." },
];

function Information() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(null);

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
          NEXUS · {t("information").toUpperCase()}
        </span>
        <button
          onClick={() => navigate(-1)}
          className="border border-[#1a2a40] text-[#c9a96e] px-4 py-1.5 rounded text-xs bg-transparent hover:bg-[#1a2a40] transition"
        >
          ← Back
        </button>
      </div>

      <div style={{ maxWidth: "980px", margin: "0 auto", padding: "50px 20px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <p style={{ color: "#c9a96e", fontSize: "12px", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "10px" }}>
            Everything You Need To Know
          </p>
          <h1 style={{ fontSize: "32px", color: "#1a1a1a", fontFamily: "'Playfair Display', Georgia, serif" }}>
            Hotel Information
          </h1>
        </div>

        {/* Amenities */}
        <section style={{ marginBottom: "50px" }}>
          <h2 style={{ fontSize: "18px", color: "#1a1a1a", marginBottom: "18px", fontWeight: 700 }}>
            🛎️ Amenities & Facilities
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
            {amenities.map((a) => (
              <div
                key={a.title}
                style={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  padding: "20px",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                }}
              >
                <div style={{ fontSize: "22px", color: "#c9a96e", marginBottom: "10px" }}>{a.icon}</div>
                <h3 style={{ fontSize: "14px", color: "#1a1a1a", margin: "0 0 6px" }}>{a.title}</h3>
                <p style={{ fontSize: "12px", color: "#64748b", margin: 0, lineHeight: 1.6 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Policies */}
        <section style={{ marginBottom: "50px" }}>
          <h2 style={{ fontSize: "18px", color: "#1a1a1a", marginBottom: "18px", fontWeight: 700 }}>
            📋 Booking Policies
          </h2>
          <div style={{ background: "white", borderRadius: "14px", border: "1px solid #e2e8f0", overflow: "hidden" }}>
            {policies.map((p, i) => (
              <div
                key={p.title}
                style={{
                  display: "grid",
                  gridTemplateColumns: "220px 1fr",
                  gap: "16px",
                  padding: "16px 22px",
                  borderBottom: i < policies.length - 1 ? "1px solid #f1f5f9" : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#1a1a1a", fontWeight: 700, fontSize: 13 }}>
                  <FaClock style={{ color: "#c9a96e" }} /> {p.title}
                </div>
                <p style={{ margin: 0, fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section style={{ marginBottom: "50px" }}>
          <h2 style={{ fontSize: "18px", color: "#1a1a1a", marginBottom: "18px", fontWeight: 700 }}>
            ❓ Frequently Asked Questions
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {faqs.map((f, i) => (
              <div
                key={f.q}
                style={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    padding: "14px 20px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#1a1a1a",
                    textAlign: "left",
                  }}
                >
                  {f.q}
                  <FaChevronDown
                    style={{
                      transition: "transform 0.2s",
                      transform: openFaq === i ? "rotate(180deg)" : "rotate(0deg)",
                      color: "#c9a96e",
                      flexShrink: 0,
                      marginLeft: 12,
                    }}
                  />
                </button>
                {openFaq === i && (
                  <p style={{ margin: 0, padding: "0 20px 16px", fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>
                    {f.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          style={{
            background: "#1a1a1a",
            borderRadius: "14px",
            padding: "30px",
            color: "white",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <FaPhoneAlt style={{ color: "#c9a96e", fontSize: 18 }} />
            <div>
              <p style={{ margin: 0, fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1 }}>Call Us</p>
              <p style={{ margin: "2px 0 0", fontSize: 14, fontWeight: 600 }}>+91 84500 76299</p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <FaEnvelope style={{ color: "#c9a96e", fontSize: 18 }} />
            <div>
              <p style={{ margin: 0, fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1 }}>Email Us</p>
              <p style={{ margin: "2px 0 0", fontSize: 14, fontWeight: 600 }}>info@luxuryhotel.com</p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <FaMapMarkerAlt style={{ color: "#c9a96e", fontSize: 18 }} />
            <div>
              <p style={{ margin: 0, fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1 }}>Head Office</p>
              <p style={{ margin: "2px 0 0", fontSize: 14, fontWeight: 600 }}>56 Luxury Street, Bhopal</p>
            </div>
          </div>
        </section>

        <div style={{ textAlign: "center", marginTop: "36px" }}>
          <button
            onClick={() => navigate("/feedback")}
            style={{
              background: "white",
              border: "2px solid #1a1a1a",
              color: "#1a1a1a",
              padding: "12px 30px",
              borderRadius: "8px",
              fontWeight: 700,
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            Have more questions? Send us Feedback →
          </button>
        </div>
      </div>
    </div>
  );
}

export default Information;