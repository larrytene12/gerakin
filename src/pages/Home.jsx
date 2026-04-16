import { useQuery } from "convex/react"
import { api } from "../../convex/_generated/api"
import { useNavigate } from "react-router-dom"
import { useState } from "react"

const GOAL_LABELS = { muscle_gain: "Muscle Gain", weight_loss: "Weight Loss", endurance: "Endurance", flexibility: "Flexibility" }
const LEVEL_LABELS = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" }

export default function Home({ user }) {
  const navigate = useNavigate()
  const userId = user?._id || user?.id
  const upcoming = useQuery(api.booking.getUpcomingBooking, userId ? { userId } : "skip")
  const workouts = useQuery(api.workouts.getUserWorkouts, userId ? { userId } : "skip") || []

  const firstName = user?.name?.split(" ")[0] || "Athlete"
  const lastName = user?.name?.split(" ")[1] || ""
  const goalLabel = GOAL_LABELS[user?.fitnessGoal] || "MUSCLE GAIN"
  const [showFab, setShowFab] = useState(false)

  // Compute real stats from workout data
  const totalDuration = workouts.reduce((acc, w) => acc + (w.duration || 0), 0)
  const totalVolume = workouts.reduce((acc, w) => {
    return acc + (w.exercises || []).reduce((exAcc, ex) => exAcc + (ex.sets * ex.reps * ex.weight), 0)
  }, 0)
  const totalSessions = workouts.length

  const formatDate = (dateStr) => {
    if (!dateStr) return ""
    const d = new Date(dateStr)
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "short" }).toUpperCase()
  }

  const upcomingDate = upcoming?.date ? new Date(upcoming.date) : null
  const upcomingDay = upcomingDate?.getDate() || "—"
  const upcomingMonth = upcomingDate ? upcomingDate.toLocaleString("id-ID", { month: "short" }).toUpperCase() : "—"

  return (
    <div style={{ paddingBottom: 60 }}>
      {/* Hero Section */}
      <div style={{
        position: "relative",
        background: "#0A0F1E",
        borderRadius: 16,
        overflow: "hidden",
        marginBottom: 80, // Space for overlapping cards
        minHeight: 480,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
      }}>
        {/* Background Image */}
        <div style={{
          position: "absolute",
          top: 0, right: 0, bottom: 0, left: 0,
          backgroundImage: `url('/images/hero.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          opacity: 0.6,
          zIndex: 0
        }} />

        {/* Overlay Gradient */}
        <div style={{
          position: "absolute",
          top: 0, right: 0, bottom: 0, left: 0,
          background: "linear-gradient(90deg, #0A0F1E 0%, rgba(10,15,30,0.4) 100%)",
          zIndex: 1
        }} />

        <div style={{ position: "relative", zIndex: 2, padding: "0 40px" }}>
          <h1 style={{
            fontSize: "clamp(48px, 8vw, 72px)",
            fontWeight: 900,
            lineHeight: 1,
            color: "#fff",
            marginBottom: 20,
            textTransform: "uppercase",
            letterSpacing: "-2px"
          }}>
            TRANSFORMASI<br />
            TUBUHMU<br />
            <span style={{ color: "var(--accent)" }}>MULAI HARI</span><br />
            <span style={{ color: "var(--accent)" }}>INI</span>
          </h1>
          <p style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: 14,
            lineHeight: 1.6,
            maxWidth: 400,
            marginBottom: 32
          }}>
            Akses program pelatihan elit, bimbingan nutrisi presisi, dan analisis performa berbasis AI untuk mencapai puncak fisik Anda.
          </p>
          <button
            onClick={() => navigate("/trainers")}
            style={{
              padding: "16px 32px",
              background: "var(--accent)",
              color: "#000",
              border: "none",
              borderRadius: 50,
              fontWeight: 900,
              fontSize: 14,
              cursor: "pointer",
              letterSpacing: 1,
              transition: "transform 0.2s"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            PESAN SEKARANG
          </button>
        </div>

        {/* Overlapping Cards */}
        <div style={{
          position: "absolute",
          bottom: -40,
          left: 40,
          right: 40,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          zIndex: 10
        }}>
          {/* Profile Card */}
          <div style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
            color: "#0D1321"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "var(--muted)", letterSpacing: 1 }}>PROFIL PERFORMA</div>
              <span style={{ background: "var(--accent)", color: "#000", padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 800 }}>ELITE</span>
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 900, marginBottom: 20, lineHeight: 1 }}>{firstName.toUpperCase()}<br />{lastName.toUpperCase()}</h2>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 10, color: "var(--muted)", fontWeight: 700, marginBottom: 4 }}>TARGET UTAMA</div>
                <div style={{ fontSize: 14, fontWeight: 800 }}>{goalLabel.toUpperCase()}</div>
              </div>
              <div>
                <div style={{ fontSize: 10, color: "var(--muted)", fontWeight: 700, marginBottom: 4 }}>PERINGKAT GLOBAL</div>
                <div style={{ fontSize: 14, fontWeight: 800 }}>TOP 2%</div>
              </div>
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontSize: 10, color: "var(--muted)", fontWeight: 700 }}>KEMAJUAN MINGGU INI</div>
                <div style={{ fontSize: 11, fontWeight: 800 }}>68%</div>
              </div>
              <div style={{ height: 4, background: "#F1F5F9", borderRadius: 99, overflow: "hidden" }}>
                <div style={{ height: "100%", width: "68%", background: "var(--primary)", borderRadius: 99 }} />
              </div>
            </div>
          </div>

          {/* AI Card */}
          <div style={{
            background: "#0E1A3D",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            overflow: "hidden"
          }}>
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "var(--accent)", letterSpacing: 1 }}>ARTIFICIAL INTELLIGENCE</div>
                <div style={{ color: "rgba(212,255,0,0.1)", position: "absolute", top: -10, right: -10 }}>
                  <svg width="84" height="84" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9.5 15.5L13 19l-2.5 2.5L7 18l2.5-2.5zM14.5 9.5L11 6l2.5-2.5L17 7l-2.5 2.5zM19 13l-3.5-3.5 2.5-2.5L21.5 10.5 19 13zM5 11l3.5 3.5-2.5 2.5L2.5 13.5 5 11z" opacity=".3" />
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                    <path d="M13 7h-2v2h2V7zm0 4h-2v6h2v-6z" />
                  </svg>
                </div>
              </div>
              <h2 style={{ fontSize: 24, fontWeight: 900, marginBottom: 12, lineHeight: 1.2 }}>OPTIMALKAN HASIL ANDA DENGAN ANALISIS PINTAR AI</h2>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.5, marginBottom: 20 }}>
                Algoritma kami menganalisis data latihan terakhir Anda dan merekomendasikan penyesuaian beban serta nutrisi secara real-time.
              </p>
            </div>

            <button 
              className="btn btn-accent" 
              onClick={() => navigate("/analysis")}
              style={{
                alignSelf: "flex-start",
                padding: "10px 16px",
                fontSize: 11,
                fontWeight: 800,
                textTransform: "uppercase"
              }}
            >
              REKOMENDASI PINTAR AI <span style={{ marginLeft: 4 }}>⚡</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Row - Real Data */}
      <div className="grid-3" style={{ marginBottom: 48 }}>
        <div className="card" style={{ padding: 24, border: "none", background: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ fontSize: 20 }}>⏱️</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>DURASI</div>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontSize: 32, fontWeight: 900 }}>{totalDuration || 0}</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: "var(--muted)" }}>Menit</span>
          </div>
          <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>Total durasi semua sesi</div>
        </div>

        <div className="card" style={{ padding: 24, border: "none", background: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ fontSize: 20 }}>📅</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>SESI</div>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontSize: 32, fontWeight: 900 }}>{totalSessions}</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: "var(--muted)" }}>Sesi</span>
          </div>
          <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>Total sesi latihan tercatat</div>
        </div>

        <div className="card" style={{ padding: 24, border: "none", background: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ fontSize: 20 }}>🏋️</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>VOLUME</div>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontSize: 32, fontWeight: 900 }}>{(totalVolume / 1000).toFixed(1)}</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: "var(--muted)" }}>Ton</span>
          </div>
          <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>Total beban terangkat</div>
        </div>
      </div>

      {/* Next Session Section - Real Data */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>JADWAL TERDEKAT</div>
            <h2 className="section-title">SESI LATIHAN BERIKUTNYA</h2>
          </div>
          <button style={{
            background: "none", border: "none", fontSize: 11, fontWeight: 800,
            color: "var(--primary)", cursor: "pointer", textDecoration: "underline",
            textTransform: "uppercase", letterSpacing: 0.5
          }} onClick={() => navigate("/dashboard")}>
            LIHAT SEMUA JADWAL
          </button>
        </div>

        {upcoming === undefined ? (
          <div className="card" style={{ border: "none", padding: 40, textAlign: "center", color: "var(--muted)" }}>Memuat jadwal...</div>
        ) : upcoming === null || !upcoming ? (
          <div className="card" style={{ border: "none", padding: 40, textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>📅</div>
            <div style={{ fontWeight: 800, color: "var(--text)", marginBottom: 8 }}>Belum Ada Jadwal Mendatang</div>
            <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 20 }}>Yuk, booking sesi dengan pelatih elite pilihan kamu!</p>
            <button className="btn btn-primary" onClick={() => navigate("/trainers")}>CARI PELATIH SEKARANG</button>
          </div>
        ) : (
          <div className="card" style={{ padding: 0, overflow: "hidden", display: "flex", border: "none", background: "#fff" }}>
            <div style={{ width: 80, background: "var(--primary)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#fff", padding: "16px 0" }}>
              <div style={{ fontSize: 24, fontWeight: 900 }}>{upcomingDay}</div>
              <div style={{ fontSize: 11, fontWeight: 700 }}>{upcomingMonth}</div>
            </div>

            <div style={{ flex: 1, padding: 32, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                <span style={{ background: "var(--primary)", color: "#fff", padding: "4px 10px", borderRadius: 4, fontSize: 10, fontWeight: 800 }}>
                  {upcoming.sessionType?.toUpperCase() || "TRAINING"}
                </span>
                <span style={{ background: "#F1F5F9", color: "var(--muted)", padding: "4px 10px", borderRadius: 4, fontSize: 10, fontWeight: 800 }}>
                  {upcoming.duration || 90} MENIT
                </span>
                <span style={{ background: upcoming.status === "confirmed" ? "#DCFCE7" : "#FEF3C7", color: upcoming.status === "confirmed" ? "#166534" : "#92400E", padding: "4px 10px", borderRadius: 4, fontSize: 10, fontWeight: 800 }}>
                  {upcoming.status?.toUpperCase()}
                </span>
              </div>

              <h3 style={{ fontSize: 20, fontWeight: 900, marginBottom: 8, color: "#0D1321", lineHeight: 1.2 }}>
                {upcoming.notes || "SESI LATIHAN ELITE"}
              </h3>

              <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>
                🕐 {upcoming.timeSlot} WIB
              </div>
            </div>

            <div style={{ width: 100, display: "flex", alignItems: "center", justifyContent: "center", background: "#F8FAFC" }}>
              <button
                onClick={() => navigate("/booking")}
                style={{ width: 48, height: 48, borderRadius: 8, background: "#0E1A3D", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: "none" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <div style={{ position: "fixed", bottom: 30, right: 30, zIndex: 1000, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
        {showFab && (
          <div style={{
            background: "#fff", borderRadius: 12, boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
            padding: 8, display: "flex", flexDirection: "column", gap: 4, width: 200, border: "1px solid var(--border)"
          }}>
            {[
              { label: "BOOKING TRAINING", icon: "🏋️", path: "/trainers" },
              { label: "CATAT WORKOUT", icon: "📝", path: "/dashboard" },
              { label: "HUBUNGI PELATIH", icon: "💬", path: "/messages" },
            ].map(item => (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "12px", border: "none",
                  background: "transparent", cursor: "pointer", borderRadius: 8, textAlign: "left"
                }}
                onMouseEnter={e => e.currentTarget.style.background = "#F8FAFC"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                <span style={{ fontSize: 11, fontWeight: 800, color: "var(--primary)" }}>{item.label}</span>
              </button>
            ))}
          </div>
        )}
        <button 
          onClick={() => setShowFab(!showFab)}
          style={{
            width: 56, height: 56, borderRadius: 8, background: "var(--accent)", color: "#000",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 10px 20px rgba(212,255,0,0.3)", border: "none", cursor: "pointer"
          }}
        >
          <svg 
            width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" 
            strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" 
            style={{ transform: showFab ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}
          >
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>
    </div>
  )
}
