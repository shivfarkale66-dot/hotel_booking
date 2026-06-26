import React from 'react'
import { Routes, Route } from "react-router-dom"
import Login from './Login'
import Signup from './Signup'
import Home from './Home'
import Hotelsurch from './Hotelsurch'
import RoomsPage from './Rooms'

const App = () => {
  return (
   <Routes>
    <Route index element ={<Home/>}/>
    <Route path="/home" element ={<Home/>}/>
       {/* <Route index element={<Signup />} /> */}
      <Route path="/login" element={<Login />} />
      <Route path='/Signup' element={<Signup/>}/>
    <Route path="/hotels/:city" element={<Hotelsurch />} /> 
    <Route path="/rooms" element={<RoomsPage />} />

    </Routes>
  )
}

export default App