import { BrowserRouter, Routes, Route, Navigate, NavLink, useLocation, useNavigate } from "react-router-dom"
import { useState } from "react"
import Home from "./pages/Home"
import Booking from "./pages/Booking"
import Dashboard from "./pages/Dashboard"
import Trainers from "./pages/Trainers"
import Profil from "./pages/Profil"
import Login from "./pages/Login"
import AdminDashboard from "./pages/AdminDashboard"
import Analytics from "./pages/Analytics"

// Simple auth context via localStorage
function getUser() {
  try { return JSON.parse(localStorage.getItem("gerakin_user") || "null") } catch { return null }
}

const NAV_ITEMS = [
  // --- MEMBER ONLY ---
  {
    path: "/", label: "Beranda", role: "user", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
      </svg>
    )
  },
  {
    path: "/trainers", label: "Cari Pelatih", role: "user", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
      </svg>
    )
  },
  {
    path: "/booking", label: "Pemesanan Saya", role: "user", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
      </svg>
    )
  },
  {
    path: "/dashboard", label: "Statistik Fitness", role: "user", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
      </svg>
    )
  },

  // --- ADMIN ONLY ---
  {
    path: "/admin", label: "Admin Hub", role: "admin", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
      </svg>
    )
  },
  {
    path: "/analysis", label: "Analytics", role: "admin", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11 2v20c-5.07-.5-9-4.79-9-10s3.93-9.5 9-10zm2 0v8h8c-.5-4.42-4.08-7.5-8-8zm0 10v10c3.92-.5 7.5-3.58 8-8h-8z" />
      </svg>
    )
  },

  // --- SHARED ---
  {
    path: "/messages", label: "Pesan", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
      </svg>
    )
  },
  {
    path: "/profil", label: "Akun Saya", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    )
  },
]

const PAGE_TITLES = {
  "/": "Beranda Member",
  "/trainers": "Cari Pelatih",
  "/booking": "Pemesanan Saya",
  "/dashboard": "Statistik Fitness",
  "/profil": "Pengaturan Akun",
  "/admin": "Pusat Kontrol Admin",
  "/analysis": "Analisis Performa",
  "/messages": "Pusat Pesan",
}

function Sidebar({ user, onLogout }) {
  const { pathname } = useLocation()
  const initials = (user?.name || "")
    .split(" ")
    .filter(Boolean)
    .map(n => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "ADMIN"

  return (
    <aside className="sidebar" style={{ background: "#0E1A3D" }}>
      <div className="sidebar-logo" style={{ border: "none", padding: "40px 24px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <div style={{ color: "var(--accent)", fontSize: 24, fontWeight: 900, letterSpacing: 2, lineHeight: 1 }}>GERAKIN</div>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, fontWeight: 800, letterSpacing: 1 }}>
            {user?.role === "admin" ? "ADMINISTRATION" : "ELITE PERFORMANCE"}
          </div>
        </div>
      </div>

      <nav className="sidebar-nav" style={{ padding: "0 12px" }}>
        {NAV_ITEMS.filter(item => !item.role || item.role === user?.role).map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            style={({ isActive }) => ({
              borderRadius: 8,
              marginBottom: 4,
              padding: "12px 16px",
              background: isActive ? "var(--primary)" : "transparent",
              border: "none",
              color: isActive ? "var(--accent)" : "rgba(255,255,255,0.6)",
              fontWeight: 700,
              textTransform: "uppercase",
              fontSize: 11,
              letterSpacing: 0.5
            })}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {item.icon}
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-user" style={{ border: "none", padding: "24px", marginTop: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div className="sidebar-avatar" style={{
            width: 32, height: 32,
            background: user?.role === "admin" ? "var(--accent)" : "rgba(255,255,255,0.1)",
            color: user?.role === "admin" ? "#000" : "#fff",
            fontSize: 10,
            fontWeight: 900
          }}>{initials}</div>
          <div style={{ flex: 1, overflow: "hidden" }}>
            <div className="sidebar-username" style={{ fontSize: 11, fontWeight: 800 }}>{user?.name}</div>
            <div className="sidebar-role" style={{ fontSize: 9, opacity: 0.5, fontWeight: 700 }}>
              {user?.role === "admin" ? "SYSTEM ADMIN" : "ELITE MEMBER"}
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}

function TopBar({ user }) {
  const navigate = useNavigate()
  const currentUserId = user?._id || user?.id
  const notifications = useQuery(api.notifications.getMyNotifications, currentUserId ? { userId: currentUserId } : "skip") || []
  const [showNotif, setShowNotif] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const unreadCount = notifications.filter(n => !n.isRead).length

  return (
    <header className="topbar" style={{ background: "#fff", border: "none", height: 72, position: "relative", zIndex: 1000 }}>
      <div style={{ position: "relative", flex: 1, maxWidth: 440 }}>
        <div style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </div>
        <input
          className="topbar-search"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          onKeyDown={e => e.key === "Enter" && navigate("/trainers", { state: { search: searchQuery } })}
          placeholder="Cari pelatih berdasarkan nama atau keahlian..."
          style={{ width: "100%", paddingLeft: 44, background: "#F8FAFC", border: "none", borderRadius: 8 }}
        />
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ position: "relative" }}>
          <button 
            className="topbar-icon-btn" 
            onClick={() => setShowNotif(!showNotif)}
            style={{ background: "none", border: "none", position: "relative", cursor: "pointer" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            {unreadCount > 0 && (
              <span style={{ position: "absolute", top: 6, right: 6, width: 8, height: 8, borderRadius: "50%", background: "#EF4444", border: "2px solid #fff" }} />
            )}
          </button>
          
          {showNotif && (
            <div style={{
              position: "absolute", top: 48, right: 0, width: 320, background: "#fff",
              borderRadius: 12, boxShadow: "0 10px 40px rgba(0,0,0,0.15)", overflow: "hidden",
              border: "1px solid var(--border)"
            }}>
              <div style={{ padding: 16, borderBottom: "1px solid var(--border)", fontWeight: 800, fontSize: 13 }}>NOTIFIKASI</div>
              <div style={{ maxHeight: 300, overflowY: "auto" }}>
                {notifications.length === 0 ? (
                  <div style={{ padding: 20, textAlign: "center", color: "var(--muted)", fontSize: 12 }}>Belum ada notifikasi baru.</div>
                ) : (
                  notifications.map(n => (
                    <div key={n._id} style={{ padding: 16, borderBottom: "1px solid #F8FAFC", background: n.isRead ? "#fff" : "rgba(212,255,0,0.05)" }}>
                      <div style={{ fontSize: 12, fontWeight: 800 }}>{n.title}</div>
                      <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{n.description}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
        
        <button className="topbar-icon-btn" onClick={() => navigate("/profil")} style={{ background: "none", border: "none", cursor: "pointer" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
        </button>
        <div style={{ background: "#1B264F", color: "#D4FF00", padding: "6px 12px", borderRadius: 6, fontSize: 11, fontWeight: 900, letterSpacing: 1 }}>
          {user?.role === "admin" ? "ADMIN" : "ELITE MEMBER"}
        </div>
      </div>
    </header>
  )
}

function Layout({ user, onLogout }) {
  const isAdmin = user?.role === "admin"

  return (
    <div className="app-shell">
      <Sidebar user={user} onLogout={onLogout} />
      <div className="main-content">
        <TopBar user={user} />
        <main className="page-content">
          <Routes>
            {/* Member Only Routes */}
            {!isAdmin && (
              <>
                <Route path="/" element={<Home user={user} />} />
                <Route path="/trainers" element={<Trainers />} />
                <Route path="/booking" element={<Booking user={user} />} />
                <Route path="/dashboard" element={<Dashboard user={user} />} />
              </>
            )}

            {/* Admin Only Routes */}
            {isAdmin && (
              <>
                <Route path="/" element={<Navigate to="/admin" replace />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/analysis" element={<Analytics user={user} />} />
              </>
            )}

            {/* Shared Routes */}
            <Route path="/messages" element={<Messages user={user} />} />
            <Route path="/workout-log/:bookingId" element={<WorkoutLog user={user} />} />
            <Route path="/profil" element={<Profil user={user} onLogout={onLogout} />} />
            
            <Route path="*" element={<Navigate to={isAdmin ? "/admin" : "/"} replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

// Error Boundary Fallback component
function ErrorFallback({ error }) {
  return (
    <div style={{
      height: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", padding: 24,
      background: "#0E1A3D", color: "#fff", textAlign: "center"
    }}>
      <div style={{ fontSize: 64, marginBottom: 24 }}>⚠️</div>
      <h1 style={{ fontSize: 24, fontWeight: 900, marginBottom: 12 }}>Ups! Terjadi Kesalahan Terdeteksi</h1>
      <p style={{ color: "rgba(255,255,255,0.6)", maxWidth: 400, marginBottom: 32 }}>
        Ada masalah saat memuat halaman ini. Kami telah mencatat masalah ini untuk diperbaiki.
      </p>
      <div style={{
        background: "rgba(255,b,0,0.1)", padding: 16, borderRadius: 8,
        border: "1px solid rgba(255,255,255,0.1)", fontSize: 12,
        fontFamily: "monospace", marginBottom: 32, maxWidth: "100%", overflowX: "auto"
      }}>
        {error.toString()}
      </div>
      <button
        onClick={() => window.location.href = "/"}
        className="btn btn-accent"
        style={{ padding: "12px 24px" }}
      >
        KEMBALI KE BERANDA
      </button>
    </div>
  )
}

import React from "react"

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}

import { useQuery } from "convex/react"
import { api } from "../convex/_generated/api"
import Messages from "./pages/Messages"
import WorkoutLog from "./pages/WorkoutLog"

export default function App() {
  const [sessionUser, setSessionUser] = useState(getUser())

  // Real-time synchronization from Convex
  const dbUser = useQuery(api.users.getUserById, sessionUser?._id ? { id: sessionUser._id } : "skip")
  const user = dbUser || sessionUser

  const handleLogin = (userData) => {
    localStorage.setItem("gerakin_user", JSON.stringify(userData))
    setSessionUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem("gerakin_user")
    setSessionUser(null)
  }

  return (
    <ErrorBoundary>
      <BrowserRouter>
        {!user ? (
          <Login onLogin={handleLogin} />
        ) : (
          <Layout user={user} onLogout={handleLogout} />
        )}
      </BrowserRouter>
    </ErrorBoundary>
  )
}