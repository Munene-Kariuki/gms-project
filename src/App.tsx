import React from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import GymLanding from "./components/GymLanding"
import GymRegister from "./components/GymRegister"
import "./App.css"

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<GymLanding />} />
          <Route path="/register" element={<GymRegister />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
