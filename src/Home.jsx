import React, { useState ,useEffect} from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaHome,
  FaHotel,
  FaInfoCircle,
  FaCommentDots,
  FaGlobe,
  FaSignOutAlt,
  FaUser,
  FaUserPlus,
} from "react-icons/fa";


import "./Navbar.css";
import Signup from "./Signup";
import { Link } from "react-router-dom";
import Login from "./Login";
import backimg from './assets/bgimgs.jpg'
import vedio from './assets/vedio.mp4'

import './Tailwind.css'
import Mainfile from "./Mainfile";


let Home = () => {
  const [open, setOpen] = useState(false);

  // const [city, setcity] = useState("") 
  // const navigate = useNavigate()

  //  const handleSearch =()=>{
  //   navigate(`/Hotelsurch?=city${city}`)
  //  }

   const navigate = useNavigate();

  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Guests, 1 Room");

  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    setCheckIn(today.toISOString().split("T")[0]);
    setCheckOut(tomorrow.toISOString().split("T")[0]);
  }, []);

  const handleSearch = () => {
    if (!destination.trim()) {
      alert("Enter Destination");
      return;
    }

    navigate(
      `/hotels/${destination.toLowerCase()}?checkIn=${checkIn}&checkOut=${checkOut}&guests=${encodeURIComponent(
        guests
      )}`
    );
  };






  return (
    <>




      {/* ...................................................  Navbar ........................................................... */}
      <nav className="navbar">

        {/* Left */}
        <div className="left">
          <FaBars
            className="bars"
            onClick={() => setOpen(!open)}
          />
        </div>

        {/* Center */}
        <div className="logo">
          Nexus Hotel
        </div>

        {/* Right */}
        <div className="right">
          {/* <button className="login-btn" >
            <FaUser /> Login
          </button> */}
          <Link to="/login"> <button className="signup-btn">  <FaUser /> Login </button></Link>




          {/* <button className="signup-btn">
            <FaUserPlus /> Sign Up
          </button> */}
          <Link to="/signup"> <button className="signup-btn"> <FaUserPlus /> Sign Up</button></Link>
        </div>
      </nav>

      {/* Sidebar */}
      <div className={open ? "sidebar active" : "sidebar"}>
        <ul>
          <li><FaHome /> Home</li>
          <li><FaHotel /> Rent Room</li>
          <li>🛏️ Flat Rooms</li>
          <li><FaInfoCircle /> Information</li>
          <li><FaCommentDots /> Feedback</li>
          <li><FaGlobe /> English / Hindi</li>
          <li><FaSignOutAlt /> Logout</li>
        </ul>
      </div>
      {/* .............................................. MAIN ......................................................... */}


      <main>

        <div className="backgsign "
          style={{
            backgroundImage: `url(${backimg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "80vh",


          }}
        >

          <div className="absolute top-[200px] left-[250px]">
            <p className="text-yellow-400 text-lg font-semibold">
              ⭐ Luxury Hotel & Resort
            </p>

            <h1 className="w-[600px] text-6xl text-white font-bold mt-3 leading-tight">
              Enjoy A Luxury Experience
            </h1>

            <p className="w-[500px] text-white text-lg mt-4">
              Discover comfortable rooms, world-class facilities, and
              unforgettable experiences for your perfect vacation.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 border  w-[120px] h-[50px]">
                Book Now
              </button>

              <button className="border border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-black">
                Explore Rooms
              </button>
            </div>
          </div>

        </div>

        {/* .................................................. check in check out ............................................................. */}
        <br />


        <div className=" bg-white  w-full h-[80px]  flex item-center justify-center   " >



          <div className="bg-white  p-4 w-[100%] max-w-6xl ">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

              {/* <!-- Destination --> */}
              <div className="border-r pr-4">
                <label className="text-sm font-semibold text-gray-700">
                  Destination
                </label>
                <input type="text" placeholder="Where are you going?" className="w-full mt-2 outline-none text-gray-500"   
                value={destination}
        onChange={(e) => setDestination(e.target.value)}
                // value={city} onChange={(e)=> setcity(e.target.value)} 
                />
              </div>

              {/* <!-- Check In --> */}
              <div className="border-r pr-4">
                <label className="text-sm font-semibold text-gray-700">
                  Check-in
                </label>
                <input
                  type="date"
                  className="w-full mt-2 outline-none text-gray-500"
                   value={checkIn}
        min={checkIn}
        onChange={(e) => setCheckIn(e.target.value)}
                />
              </div>

              {/* <!-- Check Out --> */}
              <div className="border-r pr-4">
                <label className="text-sm font-semibold text-gray-700">
                  Check-out
                </label>
                <input
                  type="date"
                  className="w-full mt-2 outline-none text-gray-500"
                  value={checkOut}
        min={checkIn}
        onChange={(e) => setCheckOut(e.target.value)}

                />
              </div>


              <div className="border-r pr-4">
                <label className="text-sm font-semibold text-gray-700">
                  Guests & Rooms
                </label>
                <select className="w-full mt-2 outline-none text-gray-500"
                value={guests}
        onChange={(e) => setGuests(e.target.value)}
                >
                  <option>2 Guests, 1 Room</option>
                  <option>1 Guest, 1 Room</option>
                  <option>3 Guests, 2 Rooms</option>
                </select>
              </div>


              {/* <!-- Search Button --> */}
              <div className="flex items-center">
                <button
                  className="w-full h-[50px] bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"  onClick={handleSearch} >
                  Search Hotels
                </button>
              </div>
            </div>
          </div>
        </div>
        <br />


        {/* ........................................................... infromation ..................................................................................... */}

        <div className="bg-white  w-full   flex item-center justify-center   shadow-2xl p-8 ">
          <div className="w-[90%]  flex  item-center justify-around   text-slate-800  ">

            <div className=" ">  <b>Free WiFi </b> <p>High speed  Internet</p> </div>
            <div>  <b>Swimmimg pool </b> <p>Injoy and relex</p></div>
            <div> <b> Restaurant </b> <p>Food and Drink </p> </div>
            <div> <b>SPA &  Willness  </b><p>relex your body</p></div>
            <div> <b>Free Parking </b> <p>secure your vehicle</p></div>

          </div>

        </div>
        {/* .................................. our Services ............................................................ */}

        {/* 
        <div className=" w-[100%] h-[100px] bg-white  "><br />



          <h1 className=" text-4xl flex   justify-center   "> <b> Choose is your rooms </b> </h1>
          <h7 className="  w-[50px] h-[100px] text-sm ">
            Discover the perfect room for your stay. Whether you are looking for a cozy standard room,
            a spacious family suite, or a luxurious premium room, we offer comfortable accommodations designed to meet your needs.
            Enjoy modern amenities, elegant interiors, and exceptional service for a relaxing and memorable experience.
          </h7>


        </div> */}

        {/* ................................................................................................................. */}
        <br /><br />
        <div className=" justify-center  bg-white  w-full h-[50px]  text-sm ">


          <h3 className="flex justify-center text-2xl "> <b> OUR ROOMS & SUITES  </b> </h3>
          <h1 className=" flex justify-center"> Discover Our Best Rooms </h1>
          <h1 className="flex justify-center">...*...</h1>

        </div>
        {/* .............................DIV imgs ...................... */}
        <br /><br />



        <div className="full mx-auto py-10">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-white">

            {/* <!-- Card 1 --> */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 duration-300 h-[350px] ">
              <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945" className="h-56 w-full object-cover" />
              <div className="p-5">
                <h2 className="text-xl font-bold">Deluxe Room</h2>
                <p className="text-gray-500 mt-2">Luxury room with modern facilities.</p>
                <button className="mt-4 bg-blue-600 text-white px-5 py-2 w-[100px] h-[30px] rounded-3xl ">
                  Book Now
                </button>
              </div>
            </div>

            {/* <!-- Card 2 --> */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 duration-300">
              <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" className="h-56 w-full object-cover" />
              <div className="p-5">
                <h2 className="text-xl font-bold">Premium Suite</h2>
                <p className="text-gray-500 mt-2">Premium stay with beautiful views.</p>
                <button className="mt-4 bg-blue-600 text-white px-5 py-2   w-[100px] h-[30px] rounded-3xl ">
                  Book Now
                </button>
              </div>
            </div>

            {/* <!-- Card 3 --> */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 duration-300">
              <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427" className="h-56 w-full object-cover " />
              <div className="p-5">
                <h2 className="text-xl font-bold">Family Room</h2>
                <p className="text-gray-500 mt-2">Perfect room for family vacations.</p>
                <button className="mt-4 bg-blue-600 text-white px-5 py-2  w-[100px] h-[30px] rounded-3xl ">
                  Book Now
                </button>
              </div>
            </div>

            {/* <!-- Card 4 --> */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 duration-300">
              <img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461" className="h-56 w-full object-cover" />
              <div className="p-5">
                <h2 className="text-xl font-bold">Luxury Suite</h2>
                <p className="text-gray-500 mt-2">Experience world-class comfort.</p>
                <button className="mt-4 bg-blue-600 text-white px-5 py-2    w-[100px] h-[30px] rounded-3xl ">
                  Book Now
                </button>
              </div>
            </div>

          </div>

        </div>
        <br />
        {/* ........................................................ videos part ................................................................ */}



        <div className="relative h-screen w-screen overflow-hidden">
          {/* Background Video */}
          <video
            src={vedio}
            autoPlay
            muted
            loop
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover -z-10" />

          {/* Optional Overlay */}
          <div className="absolute inset-0 bg-black/40 -z-10"></div>

          {/* Foreground Content */}
          <div className="flex items-center justify-center h-full text-center text-white">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">DisCover A Place Where</h1>
              <p className="text-lg md:text-2xl">
                Magic Starts
              </p>
            </div>
          </div>
        </div>





      </main>

      {/* .........................................FOOTER ............................................................ */}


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
                <li><a href="#" className="hover:text-white">Home</a></li>
                <li><a href="#" className="hover:text-white">Rooms</a></li>
                <li><a href="#" className="hover:text-white">Services</a></li>
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>

            {/* <!-- Contact Info --> */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-2 text-gray-400">
                <li>📍 56 Luxury Street, Bhopal </li>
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
            © 2026 Luxury Hotel. All Rights Reserved.
          </div>

        </div>
      </footer>

    </>
  );
}

export default Home