import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import WineLanding from './pages/WineLanding.jsx'
import Certificate from './pages/Certificate.jsx'
import Cava from './pages/Cava.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WineLanding />} />
        <Route path="/wine/:short_code" element={<WineLanding />} />
        <Route path="/wine/:short_code/certificate" element={<Certificate />} />
        <Route path="/cava" element={<Cava />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
