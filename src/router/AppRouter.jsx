import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from '../pages/Home'
import Supercars from '../pages/Supercars'
import CarDetails from '../pages/CarDetails'
import Showroom3D from '../pages/Showroom3D'
import VRExperience from '../pages/VRExperience'
import SmartAI from '../pages/SmartAI'
import AIChat from '../pages/AIChat'
import Compare from '../pages/Compare'
import About from '../pages/About'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Garage from '../pages/Garage'
import MultiplayerRoom from '../pages/MultiplayerRoom'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/supercars" element={<Supercars />} />
        <Route path="/supercars/:carId" element={<CarDetails />} />
        <Route path="/showroom" element={<Showroom3D />} />
        <Route path="/vr" element={<VRExperience />} />
        <Route path="/ai" element={<SmartAI />} />
        <Route path="/ai-chat" element={<AIChat />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/garage" element={<Garage />} />
        <Route path="/multiplayer" element={<MultiplayerRoom />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter