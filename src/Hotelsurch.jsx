import React, { useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'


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


const hotelsData = [
  {
    id: 1,
    name: "CORTYART By Marriott",
    stars: 5,
    price: "250",
    rating: "4.4",
    reviews: "10,500",
    distance: "1.40 km from City Center",
    img: img1,
    lat: 23.2599,
    lng: 77.4126,
    mapQuery: "Courtyard by Marriott Bhopal",
  },
  {
    id: 2,
    name: "Pride Hotel Bhopal",
    stars: 4,
    price: "500",
    rating: "4.4",
    reviews: "10,500",
    distance: "2.1 km from City Center",
    img: img2,
    lat: 23.2473,
    lng: 77.4015,
    mapQuery: "Pride Hotel Bhopal",
  },
  {
    id: 3,
    name: "Enrise by Sayaji Bhopal",
    stars: 5,
    price: "250",
    rating: "4.4",
    reviews: "10,500",
    distance: "3.0 km from City Center",
    img: img3,
    lat: 23.2156,
    lng: 77.4304,
    mapQuery: "Enrise by Sayaji Bhopal",
  },
  {
    id: 4,
    name: "Hyatt Place Bhopal",
    stars: 5,
    price: "250",
    rating: "4.5",
    reviews: "9,800",
    distance: "1.8 km from City Center",
    img: img4,
    lat: 23.2330,
    lng: 77.4240,
    mapQuery: "Hyatt Place Bhopal",
  },
  {
    id: 5,
    name: "Golden Tulip Bhopal",
    stars: 5,
    price: "250",
    rating: "4.3",
    reviews: "8,200",
    distance: "2.5 km from City Center",
    img: img5,
    lat: 23.2680,
    lng: 77.4050,
    mapQuery: "Golden Tulip Bhopal",
  },
  {
    id: 6,
    name: "Hotel Oasis Blue",
    stars: 5,
    price: "250",
    rating: "4.2",
    reviews: "7,500",
    distance: "4.0 km from City Center",
    img: img6,
    lat: 23.2510,
    lng: 77.3980,
    mapQuery: "Hotel Oasis Blue Bhopal",
  },
  {
    id: 7,
    name: "Taj LandFront Bhopal",
    stars: 5,
    price: "350",
    rating: "4.7",
    reviews: "12,000",
    distance: "0.8 km from City Center",
    img: img9,
    lat: 23.2620,
    lng: 77.4130,
    mapQuery: "Taj Hotel Bhopal",
  },
  {
    id: 8,
    name: "Hotel Fortune INN",
    stars: 5,
    price: "250",
    rating: "4.4",
    reviews: "10,500",
    distance: "3.2 km from City Center",
    img: img8,
    lat: 23.2280,
    lng: 77.4190,
    mapQuery: "Fortune Inn Bhopal",
  },
  {
    id: 9,
    name: "Radisson Bhopal",
    stars: 5,
    price: "300",
    rating: "4.5",
    reviews: "9,800",
    distance: "2.0 km from City Center",
    img: img10,
    lat: 23.2390,
    lng: 77.4350,
    mapQuery: "Radisson Hotel Bhopal",
  },
  {
    id: 10,
    name: "Hotel IDYLLC INN",
    stars: 5,
    price: "200",
    rating: "4.3",
    reviews: "8,500",
    distance: "5.0 km from City Center",
    img: img11,
    lat: 23.2700,
    lng: 77.3900,
    mapQuery: "Hotel Idyllic Inn Bhopal",
  },
]

const Hotelsurch = () => {

  const { city } = useParams()
  const [searchParams] = useSearchParams()
  const checkIn = searchParams.get("checkIn")
  const checkOut = searchParams.get("checkOut")
  const guests = searchParams.get("guests")

  
  const [selectedHotel, setSelectedHotel] = useState(null)


  const getMapUrl = () => {
    if (selectedHotel) {
   
      return `https://maps.google.com/maps?q=${encodeURIComponent(selectedHotel.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`
    }

    return `https://maps.google.com/maps?q=${encodeURIComponent(city || 'Bhopal')}&t=&z=13&ie=UTF8&iwloc=&output=embed`
  }

  return (
    <>
     {/* ===================== NAVBAR ===================== */}
<div style={{
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  background: "#1a1a1a",
  height: "80px",
  padding: "0 40px",
  gap: "16px",
  position: "sticky",
  top: 0,
  zIndex: 100,
  borderBottom: "1px solid #2a2a2a",
}}>

  {/* LOGO */}
  <div style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", flexShrink: 0 }}>
    <div style={{
      width: "44px",
      height: "44px",
      background: "linear-gradient(135deg, #c9a96e, #a07840)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
    }}>
      <span style={{
        color: "white",
        fontSize: "20px",
        fontFamily: "'Playfair Display', Georgia, serif",
        fontWeight: "700",
      }}>N</span>
    </div>
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
      <span style={{
        fontFamily: "'Playfair Display', Georgia, serif",
        fontSize: "20px",
        fontWeight: "700",
        letterSpacing: "6px",
        color: "white",
        textTransform: "uppercase",
      }}>NEXUS</span>
      <div style={{ display: "flex", alignItems: "center", gap: "5px", margin: "3px 0" }}>
        <div style={{ flex: 1, height: "0.5px", background: "#c9a96e" }} />
        <span style={{ color: "#c9a96e", fontSize: "8px" }}>✦</span>
        <div style={{ flex: 1, height: "0.5px", background: "#c9a96e" }} />
      </div>
      <span style={{
        fontFamily: "sans-serif",
        fontSize: "8px",
        fontWeight: "600",
        letterSpacing: "4px",
        color: "#c9a96e",
        textTransform: "uppercase",
      }}>HOTEL & RESORT</span>
    </div>
  </div>

  {/* SEARCH FIELDS */}
  <div style={{
    display: "flex",
    alignItems: "center",
    gap: "0",
    background: "#111",
    border: "1px solid #333",
    borderRadius: "4px",
    overflow: "hidden",
    flex: 1,
    maxWidth: "680px",
  }}>

    {/* Destination */}
    <div style={{ padding: "8px 16px", borderRight: "1px solid #333", flex: 2 }}>
      <p style={{ fontSize: "9px", color: "#c9a96e", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px", fontFamily: "sans-serif" }}>
        Destination
      </p>
      <input
        type="text"
        placeholder="City or hotel name"
        defaultValue={city}
        style={{
          background: "transparent",
          border: "none",
          outline: "none",
          color: "white",
          fontSize: "13px",
          width: "100%",
          fontFamily: "sans-serif",
        }}
      />
    </div>

    {/* Check In */}
    <div style={{ padding: "8px 16px", borderRight: "1px solid #333", flex: 1 }}>
      <p style={{ fontSize: "9px", color: "#c9a96e", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px", fontFamily: "sans-serif" }}>
        Check In
      </p>
      <input
        type="date"
        defaultValue={checkIn}
        style={{
          background: "transparent",
          border: "none",
          outline: "none",
          color: "white",
          fontSize: "13px",
          width: "100%",
          fontFamily: "sans-serif",
          colorScheme: "dark",
        }}
      />
    </div>

    {/* Check Out */}
    <div style={{ padding: "8px 16px", flex: 1 }}>
      <p style={{ fontSize: "9px", color: "#c9a96e", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px", fontFamily: "sans-serif" }}>
        Check Out
      </p>
      <input
        type="date"
        defaultValue={checkOut}
        style={{
          background: "transparent",
          border: "none",
          outline: "none",
          color: "white",
          fontSize: "13px",
          width: "100%",
          fontFamily: "sans-serif",
          colorScheme: "dark",
        }}
      />
    </div>
  </div>

  {/* SEARCH BUTTON */}
  <button
    style={{
      background: "transparent",
      border: "1px solid #c9a96e",
      color: "#c9a96e",
      padding: "10px 24px",
      fontSize: "11px",
      fontFamily: "sans-serif",
      letterSpacing: "3px",
      textTransform: "uppercase",
      fontWeight: "600",
      cursor: "pointer",
      borderRadius: "2px",
      flexShrink: 0,
      transition: "all 0.2s",
    }}
    onMouseEnter={e => {
      e.currentTarget.style.background = "#c9a96e";
      e.currentTarget.style.color = "#1a1a1a";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.background = "transparent";
      e.currentTarget.style.color = "#c9a96e";
    }}
  >
    Search
  </button>

</div>     {/* ............................................... main   ................................................................. */}


      <main className="flex" style={{ height: 'calc(100vh - 80px)' }}>

         {/* --------- Hotel List ---------  */}


        <div className="w-1/2 overflow-y-auto p-4 bg-gray-50">

          {/* Heading */}
          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-800 capitalize">
              Hotels in {city}
            </h2>
            <p className="text-sm text-gray-500">{hotelsData.length} properties found</p>
            {selectedHotel && (
              <div className="mt-2 inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-sm px-3 py-1 rounded-full">
                <span>📍</span>
                <span>Map showing: <b>{selectedHotel.name}</b></span>
                <button
                  onClick={() => setSelectedHotel(null)}
                  className="ml-1 text-blue-400 hover:text-blue-700 font-bold"
                >
                  ✕
                </button>
              </div>
            )}
          </div>

         {/* ....................... map....................................... */}
          <div className="space-y-4">
            {hotelsData.map((hotel) => (
              <div
                key={hotel.id}
                onClick={() => setSelectedHotel(hotel)}
                className={`bg-white rounded-xl border transition-all cursor-pointer flex gap-4 p-4 hover:shadow-lg hover:border-blue-400
                  ${selectedHotel?.id === hotel.id
                    ? 'border-blue-500 shadow-lg ring-2 ring-blue-300'
                    : 'border-gray-200 shadow-sm'
                  }`}
              >
             
                <div className="relative flex-shrink-0">
                  <img
                    src={hotel.img}
                    alt={hotel.name}
                    className="w-[180px] h-[140px] object-cover rounded-lg"
                  />
                
                  {selectedHotel?.id === hotel.id && (
                    <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                      📍 On Map
                    </div>
                  )}
                </div>

             
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-gray-800 truncate">{hotel.name}</h3>

                
                  <p className="text-yellow-400 text-sm mt-1">
                    {'★'.repeat(hotel.stars)}{'☆'.repeat(5 - hotel.stars)}
                  </p>

                  <p className="text-gray-500 text-xs mt-1">📍 {hotel.distance}</p>

                  <div className="mt-2 flex items-center gap-2">
                    <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
                      {hotel.rating}
                    </span>
                    <span className="text-gray-500 text-xs">{hotel.reviews} reviews</span>
                  </div>

                  <p className="text-blue-600 text-xs mt-2 font-medium">
                    🗺️ Click to see on map
                  </p>
                </div>

                
                <div className="border-l border-gray-100 pl-4 flex flex-col justify-between items-center flex-shrink-0 w-[130px]">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-800">${hotel.price}</p>
                    <p className="text-gray-400 text-xs">per night</p>
                    <p className="text-gray-400 text-xs mt-1">Booking.com</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation() // Card click se alag rakho
                    }}
                    className="w-full h-[38px] bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-semibold mt-2"
                  >
                    book now 
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---------  Map --------- */}
        <div className="w-1/2 sticky top-0 h-full">
          {/* Map Header */}
          <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center gap-2">
            <span className="text-sm text-gray-600">
              {selectedHotel
                ? `📍 Showing: ${selectedHotel.name}`
                : `🗺️ Hotels in ${city} — hotel card click karo location dekhne ke liye`}
            </span>
          </div>

        
          <iframe
            key={selectedHotel?.id || 'default'} // key change hone par iframe reload hoga
            title="Hotel Location Map"
            src={getMapUrl()}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          />
        </div>

      </main>
    </>
  )
}

export default Hotelsurch