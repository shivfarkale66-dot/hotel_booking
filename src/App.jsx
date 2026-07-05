import React from 'react'
import { Routes, Route } from "react-router-dom"
import Login from './Login'
import Signup from './Signup'
import Home from './Home'
import Hotelsurch from './Hotelsurch'
import RoomsPage from './Rooms'
import BookingConfirmation from './BookingConfirmation'
import Profile from './Profile'
import About from './About'
import Information from './Information'
import Feedback from './Feedback'


const App = () => {
  return (
   <Routes>
    <Route index element ={<Home/>}/>
    <Route path="/home" element ={<Home/>}/>
       {/* <Route index element={<Signup />} /> */}
      <Route path="/login" element={<Login />} />
      <Route path='/signup' element={<Signup/>}/>
    <Route path="/hotels/:city" element={<Hotelsurch />} /> 
    <Route path="/rooms" element={<RoomsPage />} />
<Route path="/booking-confirmation" element={<BookingConfirmation />} />
<Route path="/profile" element={<Profile />} />
<Route path="/about" element={<About />} />
<Route path="/information" element={<Information />} />
<Route path="/feedback" element={<Feedback />} />


    </Routes>
  )
}

export default App