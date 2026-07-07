import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaBars, FaHome, FaHotel, FaInfoCircle, FaCommentDots, FaSignOutAlt, FaUser, FaUserPlus, FaTimes,} from "react-icons/fa";
import "./Navbar.css";
import backimg from './assets/background.jpg';
import vedio from './assets/vedio.mp4';
import './Tailwind.css';
import RoomsPage from "./Rooms";

let Home = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Guests, 1 Room");

  //  loggedInUser check karo
  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("loggedInUser")) || null
  );

  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    setCheckIn(today.toISOString().split("T")[0]);
    setCheckOut(tomorrow.toISOString().split("T")[0]);}, []);

  //  Logout function
  const handleLogout = () => {
    const confirmLogout = window.confirm("Logout Successfully!");
    if (!confirmLogout) return

    localStorage.removeItem("loggedInUser")
    setLoggedInUser(null)
    setOpen(false)
    navigate("/")
  }

  const handleSearch = () => {
    if (!destination.trim()) {
      alert("Enter Destination")
      return
    }
    navigate(
      `/hotels/${destination.toLowerCase()}?checkIn=${checkIn}&checkOut=${checkOut}&guests=${encodeURIComponent(guests)}`
    )
  }

  return (
    <>
      <div className="all">
        {/* ========================================================= NAVBAR ============================================== */}
        <nav className="navbar">
          <div className="left">
            <FaBars className="bars" onClick={() => setOpen(!open)} />
          </div>

          <div className="logo">

            <div style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}>

             
              <div style={{
                width: "44px",
                height: "44px",
                background: "linear-gradient(135deg, #c9a96e, #a07840)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",  }}>
                <span style={{
                  color: "white",
                  fontSize: "20px",
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: "700",
                  letterSpacing: "1px", }}>N</span>
              </div>

              
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
                <span style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "22px",
                  fontWeight: "700",
                  letterSpacing: "6px",
                  color: "#1a1a1a",
                  textTransform: "uppercase",  }}>
                  NEXUS
                </span>

                {/*  .................................    Gold line ....................................................... */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  margin: "3px 0", }}>
                  <div style={{ flex: 1, height: "0.5px", background: "#c9a96e" }} />
                  <span style={{ color: "#c9a96e", fontSize: "8px" }}>✦</span>
                  <div style={{ flex: 1, height: "0.5px", background: "#c9a96e" }} />
                </div>

                <span style={{
                  fontFamily: "sans-serif",
                  fontSize: "9px",
                  fontWeight: "600",
                  letterSpacing: "4px",
                  color: "#c9a96e",
                  textTransform: "uppercase", }}>
                  HOTEL & RESORT
                </span>
              </div>
            </div>
          </div>

          {/* ...................   Conditional Login/Logout ...................................... */}
          <div className="right">
            {loggedInUser ? (
              <>
           
                <span
                  style={{ color: "#1a1a1a", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}
                  onClick={() => navigate("/profile")}
                  title="View Profile"  >
                  👋 {loggedInUser.username}
                </span>
                <button
                  className="signup-btn"
                  onClick={handleLogout}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 22px",
                    background: "#dc2626",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }} >
                  <FaSignOutAlt /> {"Logout"}
                </button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <button className="signup-btn"><FaUser /> {"Login"}</button>
                </Link>
                <Link to="/signup">
                  <button className="signup-btn"><FaUserPlus /> {"Sign Up"}</button>
                </Link>
              </>
            )}
          </div>
        </nav>

        {/*  ..................................................................     Overlay                ......................... */}
        {open && (
          <div
            onClick={() => setOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 40,
              background: "rgba(0,0,0,0.3)",
            }} />)}

        {/*  ................................................. Sidebar  ........................................... */}


        <div
          className={open ? "sidebar active" : "sidebar"} style={{ zIndex: 50 }}>
          <ul>
            <li onClick={() => { setOpen(false); navigate("/about"); }}><FaHome /> {"About"}</li>

            {loggedInUser && (
              <>
                <li onClick={() => { setOpen(false); navigate("/booking-confirmation"); }}>📊 {"My Dashboard"}</li>
                <li onClick={() => { setOpen(false); navigate("/profile"); }}><FaUser /> {"My Profile"}</li>
              </>
            )}
            <li onClick={() => { setOpen(false); navigate("/information"); }}><FaInfoCircle /> {"Information"}</li>
            <li onClick={() => { setOpen(false); navigate("/feedback"); }}><FaCommentDots /> {"Feedback"}</li>
            {/* ✅ Sidebar mein bhi conditional */}
            {loggedInUser ? (
              <li onClick={handleLogout} style={{ color: "#ef4444" }}>
                <FaSignOutAlt /> {"Logout"}
              </li>
            ) : (
              <>
                <li onClick={() => { setOpen(false); navigate("/login"); }}>
                  <FaUser /> {"Login"}
                </li>
                <li onClick={() => { setOpen(false); navigate("/signup"); }}>
                  <FaUserPlus /> {"Sign Up"}
                </li>
              </>
            )}
          </ul>
        </div>

        {/*  ............................................  MAIN  ................................................... */}
        <main>
          <div
            className="backgsign"
            style={{
              backgroundImage: `url(${backimg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "80vh",
            }} >
            <div className="absolute top-[200px] left-[250px]">
              <p className="text-yellow-400 text-lg font-semibold">
                {"★ Luxury Hotel & Resort"}
              </p>
              <h1 className="w-[600px] text-6xl text-white font-bold mt-3 leading-tight">
                {"Enjoy A Luxury Experience"}
              </h1>
              <p className="w-[500px] text-white text-lg mt-4">
                {"Discover comfortable rooms, world-class facilities, and unforgettable experiences for your perfect vacation."}
              </p>
              <div className="mt-8 flex gap-4">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 border w-[120px] h-[50px]">
                  {"Book Now"}
                </button>
                <button
                  onClick={() => navigate("/rooms")}
                  className="border border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-black transition font-medium">
                  {"Premium Rooms"}
                </button>
              </div>
            </div>
          </div>

          {/*    .........................................    Check In / Check Out   .............................................. */}
          <br />
          <div className="bg-white w-full h-[80px] flex item-center justify-center">
            <div className="bg-white p-4 w-[100%] max-w-6xl">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="border-r pr-4">
                  <label className="text-sm font-semibold text-gray-700">Destination</label>
                  <input
                    type="text"
                    placeholder={"Where are you going?"}
                    className="w-full mt-2 outline-none text-gray-500"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>
                <div className="border-r pr-4">
                  <label className="text-sm font-semibold text-gray-700">Check-in</label>
                  <input
                    type="date"
                    className="w-full mt-2 outline-none text-gray-500"
                    value={checkIn}
                    min={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                </div>
                <div className="border-r pr-4">
                  <label className="text-sm font-semibold text-gray-700">Check-out</label>
                  <input
                    type="date"
                    className="w-full mt-2 outline-none text-gray-500"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                  />
                </div>
                <div className="border-r pr-4">
                  <label className="text-sm font-semibold text-gray-700">Guests & Rooms</label>
                  <select
                    className="w-full mt-2 outline-none text-gray-500"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  >
                    <option>2 Guests, 1 Room</option>
                    <option>1 Guest, 1 Room</option>
                    <option>3 Guests, 2 Rooms</option>
                  </select>
                </div>
                <div className="flex items-center">
                  <button
                    className="w-full h-[50px] bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
                    onClick={handleSearch}
                  >
                    {"Search Hotels"}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <br />

          {/*.......................................................... Information    ...................................................... */}
          <div className="bg-white w-full flex item-center justify-center shadow-2xl p-8">
            <div className="w-[90%] flex item-center justify-around text-slate-800">
              <div><b>Free WiFi</b><p>High speed Internet</p></div>
              <div><b>Swimming pool</b><p>Enjoy and relax</p></div>
              <div><b>Restaurant</b><p>Food and Drink</p></div>
              <div><b>SPA & Wellness</b><p>Relax your body</p></div>
              <div><b>Free Parking</b><p>Secure your vehicle</p></div>
            </div>
          </div>

          <br /><br />
          <div className="justify-center bg-white w-full h-[50px] text-sm">
            <h3 className="flex justify-center text-2xl"><b>OUR ROOMS & SUITES</b></h3>
            <h1 className="flex justify-center">Discover Our Best Rooms</h1>
            <h1 className="flex justify-center">...*...</h1>
          </div>

          <br /><br />
          <div className="full mx-auto py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-white">
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 duration-300 h-[350px]">
                <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945" className="h-56 w-full object-cover" />
                <div className="p-5">
                  <h2 className="text-xl font-bold">Deluxe Room</h2>
                  <p className="text-gray-500 mt-2">Luxury room with modern facilities.</p>
                  <button className="mt-4 bg-blue-600 text-white px-5 py-2 w-[100px] h-[30px] rounded-3xl">Book Now</button>
                </div>
              </div>
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 duration-300">
                <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" className="h-56 w-full object-cover" />
                <div className="p-5">
                  <h2 className="text-xl font-bold">Premium Suite</h2>
                  <p className="text-gray-500 mt-2">Premium stay with beautiful views.</p>
                  <button className="mt-4 bg-blue-600 text-white px-5 py-2 w-[100px] h-[30px] rounded-3xl">Book Now</button>
                </div>
              </div>
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 duration-300">
                <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427" className="h-56 w-full object-cover" />
                <div className="p-5">
                  <h2 className="text-xl font-bold">Family Room</h2>
                  <p className="text-gray-500 mt-2">Perfect room for family vacations.</p>
                  <button className="mt-4 bg-blue-600 text-white px-5 py-2 w-[100px] h-[30px] rounded-3xl">Book Now</button>
                </div>
              </div>
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 duration-300">
                <img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461" className="h-56 w-full object-cover" />
                <div className="p-5">
                  <h2 className="text-xl font-bold">Luxury Suite</h2>
                  <p className="text-gray-500 mt-2">Experience world-class comfort.</p>
                  <button className="mt-4 bg-blue-600 text-white px-5 py-2 w-[100px] h-[30px] rounded-3xl">Book Now</button>
                </div>
              </div>
            </div>
          </div>

          <br />
          {/* ......................................................... Video Section ................................................................ */}
          <div className="relative h-screen w-screen overflow-hidden">
            <video
              src={vedio}
              autoPlay
              muted
              loop
              playsInline
              className="absolute top-0 left-0 w-full h-full object-cover -z-10"
            />
            <div className="absolute inset-0 bg-black/40 -z-10"></div>
            <div className="flex items-center justify-center h-full text-center text-white">
              <div>
                <h1 className="text-4xl md:text-6xl font-bold mb-4">Discover A Place Where</h1>
                <p className="text-lg md:text-2xl">Magic Starts</p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white text-white py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">Luxury Hotel</h2>
                <p className="text-gray-400">
                  Experience comfort, elegance, and world-class hospitality.
                  Your perfect stay starts here.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><span onClick={() => navigate("/")} className="hover:text-white cursor-pointer">Home</span></li>
                  <li><span onClick={() => navigate("/rooms")} className="hover:text-white cursor-pointer">Rooms</span></li>
                  <li><span onClick={() => navigate("/rooms")} className="hover:text-white cursor-pointer">Services</span></li>
                  <li><span onClick={() => navigate("/about")} className="hover:text-white cursor-pointer">About</span></li>
                  <li><span onClick={() => navigate("/feedback")} className="hover:text-white cursor-pointer">Contact</span></li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>📍 56 Luxury Street, Bhopal</li>
                  <li>📞 +91 84500 76299</li>
                  <li>✉️ info@luxuryhotel.com</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
                <div className="flex gap-4 text-2xl">
                  <a href="#" className="hover:text-yellow-400">📘</a>
                  <a href="#" className="hover:text-yellow-400">📷</a>
                  <a href="#" className="hover:text-yellow-400">🐦</a>
                  <a href="#" className="hover:text-yellow-400">▶️</a>
                </div>
              </div>
            </div>
            <div className="text-center text-gray-400">
              © 2026 LuxurY Hotel. All Rights Reserved.
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Home;