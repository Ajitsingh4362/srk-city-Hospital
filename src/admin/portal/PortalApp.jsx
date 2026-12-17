'use client'
// Patient portal (login + dashboard), browser-only like the admin panel.
import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import PatientLogin from './PatientLogin'
import PatientDashboard from './PatientDashboard'

// Links to the website ("/", "/hi/...") leave the portal app with a full page load
function LeavePortal() {
  const { pathname, search } = useLocation()
  useEffect(() => { window.location.replace(pathname + search) }, [pathname, search])
  return null
}

export default function PortalApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/patient-login" element={<PatientLogin />} />
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="*" element={<LeavePortal />} />
      </Routes>
    </BrowserRouter>
  )
}
