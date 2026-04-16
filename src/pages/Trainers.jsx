import { useQuery } from "convex/react"
import { api } from "../../convex/_generated/api"
import { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"

const FILTERS = ["Semua", "Strength", "HIIT", "Yoga", "CrossFit", "Cardio", "Boxing"]

// Map trainer names to their photos (fallback for DB trainers)
const TRAINER_PHOTOS = {
  "Andre Wijaya": "/images/trainer_andre.png",
  "Saraswati Putri": "/images/trainer_saraswati.png",
  "Bima Sakti": "/images/trainer_bima.png",
  "Maya Lestari": "/images/trainer_maya.png",
  "Raka Pratama": "/images/trainer_raka.png",
  "Diana Kusuma": "/images/trainer_andre.png", // fallback
}

// Static trainer cards for display (matching the design)
const STATIC_TRAINERS = [
  {
    _id: "t1",
    name: "Andre Wijaya",
    photo: "/images/trainer_andre.png",
    specialization: ["Strength", "Bodybuilding"],
    rating: 4.9,
    totalClients: 120,
    pricePerSession: 150000,
    availableHours: { start: "07:00", end: "20:00" },
    experience: "8 tahun",
  },
  {
    _id: "t2",
    name: "Saraswati Putri",
    photo: "/images/trainer_saraswati.png",
    specialization: ["Yoga", "Pilates"],
    rating: 4.8,
    totalClients: 85,
    pricePerSession: 175000,
    availableHours: { start: "06:00", end: "18:00" },
    experience: "6 tahun",
  },
  {
    _id: "t3",
    name: "Bima Sakti",
    photo: "/images/trainer_bima.png",
    specialization: ["HIIT", "CrossFit"],
    rating: 5.0,
    totalClients: 200,
    pricePerSession: 200000,
    availableHours: { start: "08:00", end: "21:00" },
    experience: "10 tahun",
  },
  {
    _id: "t4",
    name: "Maya Lestari",
    photo: "/images/trainer_maya.png",
    specialization: ["Cardio", "Endurance"],
    rating: 4.6,
    totalClients: 54,
    pricePerSession: 160000,
    availableHours: { start: "05:00", end: "17:00" },
    experience: "5 tahun",
  },
  {
    _id: "t5",
    name: "Raka Pratama",
    photo: "/images/trainer_raka.png",
    specialization: ["Strength", "Powerlifting"],
    rating: 4.7,
    totalClients: 60,
    pricePerSession: 190000,
    availableHours: { start: "09:00", end: "20:00" },
    experience: "7 tahun",
  },
  {
    _id: "t6",
    name: "Diana Kusuma",
    photo: "/images/trainer_andre.png",
    specialization: ["Boxing", "Cardio"],
    rating: 5.0,
    totalClients: 34,
    pricePerSession: 185000,
    availableHours: { start: "07:00", end: "19:00" },
    experience: "9 tahun",
  },
]

const SPEC_STYLE = {
  "Strength": { bg: "rgba(27,38,79,0.12)", color: "#1B264F" },
  "Bodybuilding": { bg: "rgba(109,40,217,0.12)", color: "#6D28D9" },
  "Yoga": { bg: "rgba(4,120,87,0.12)", color: "#047857" },
  "Pilates": { bg: "rgba(157,23,77,0.12)", color: "#9D174D" },
  "HIIT": { bg: "rgba(220,38,38,0.12)", color: "#DC2626" },
  "CrossFit": { bg: "rgba(234,88,12,0.12)", color: "#EA580C" },
  "Cardio": { bg: "rgba(4,120,87,0.12)", color: "#047857" },
  "Endurance": { bg: "rgba(7,89,133,0.12)", color: "#075985" },
  "Powerlifting": { bg: "rgba(109,40,217,0.12)", color: "#6D28D9" },
  "Boxing": { bg: "rgba(220,38,38,0.12)", color: "#DC2626" },
}

function StarRating({ rating }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24"
          fill={i <= Math.round(rating) ? "#F59E0B" : "#E2E8F0"}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
      <span style={{ fontSize: 11, color: "#F59E0B", fontWeight: 700 }}>{rating.toFixed(1)}</span>
    </div>
  )
}

export default function Trainers() {
  const navigate = useNavigate()
  const location = useLocation()
  const trainersData = useQuery(api.trainers.getActiveTrainers) || []
  const [filter, setFilter] = useState("Semua")
  const [search, setSearch] = useState(location.state?.search || "")
  const [bookmarked, setBookmarked] = useState({})

  useEffect(() => {
    if (location.state?.search !== undefined) {
      setSearch(location.state.search)
    }
  }, [location.state])

  // Merge DB trainers with static ones (for display with photos)
  const merged = trainersData.length > 0
    ? trainersData.map(t => ({
      ...t,
      photo: TRAINER_PHOTOS[t.name] || null,
      experience: t.experience || "5+ tahun",
    }))
    : STATIC_TRAINERS

  const filtered = merged.filter(t => {
    const trainerName = t.name || "Trainer"
    const trainerSpecs = t.specialization || []
    const matchFilter = filter === "Semua" || trainerSpecs.includes(filter)
    const matchSearch = trainerName.toLowerCase().includes(search.toLowerCase()) ||
      trainerSpecs.some(s => s.toLowerCase().includes(search.toLowerCase()))
    return matchFilter && matchSearch
  })

  const toggleBookmark = (e, id) => {
    e.stopPropagation()
    setBookmarked(b => ({ ...b, [id]: !b[id] }))
  }

  return (
    <div>
      {/* Filter Bar */}
      <div style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap", alignItems: "center" }}>
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "8px 18px",
              borderRadius: 99,
              border: "none",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: 12,
              fontFamily: "'Inter', sans-serif",
              transition: "all 0.15s",
              background: filter === f ? "#1B264F" : "#F1F5F9",
              color: filter === f ? "#fff" : "#64748B",
            }}
          >{f}</button>
        ))}
        <div style={{ flex: 1 }} />
        <button
          style={{
            background: "none", border: "1px solid #E2E8F0", padding: "8px 16px",
            borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 12,
            fontFamily: "'Inter', sans-serif", color: "#64748B", display: "flex", gap: 6, alignItems: "center"
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="4" y1="6" x2="20" y2="6"></line>
            <line x1="8" y1="12" x2="16" y2="12"></line>
            <line x1="11" y1="18" x2="13" y2="18"></line>
          </svg>
          Cari
        </button>
      </div>

      {/* Trainer Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: "var(--muted)" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
          <div style={{ fontWeight: 700, marginBottom: 4, color: "var(--text)" }}>Trainer tidak ditemukan</div>
          <div style={{ fontSize: 13 }}>Coba ubah filter atau kata kunci pencarian</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 40 }}>
          {filtered.map(t => {
            const initials = (t.name || "Trainer").split(" ").filter(Boolean).map(n => n[0]).slice(0, 2).join("").toUpperCase()
            return (
              <div key={t._id} style={{
                background: "#fff",
                borderRadius: 16,
                overflow: "hidden",
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(27,38,79,0.12)" }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.05)" }}
              >
                {/* Photo Area */}
                <div style={{ position: "relative", aspectRatio: "3/3.2", overflow: "hidden", background: "#1B264F" }}>
                  {t.photo ? (
                    <img src={t.photo} alt={t.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
                    />
                  ) : (
                    <div style={{
                      width: "100%", height: "100%",
                      background: "linear-gradient(160deg, #1B264F 0%, #0A0F1E 100%)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 48, fontWeight: 900, color: "rgba(255,255,255,0.15)"
                    }}>{initials}</div>
                  )}

                  {/* Gradient overlay */}
                  <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0,
                    background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)",
                    padding: "60px 14px 14px"
                  }}>
                    <div style={{ marginBottom: 2 }}>
                      <StarRating rating={t.rating} />
                    </div>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>
                      ({t.totalClients || 0}+)
                    </span>
                    <div style={{ color: "#fff", fontWeight: 900, fontSize: 17, lineHeight: 1.2, marginTop: 2 }}>
                      {t.name}
                    </div>
                  </div>

                  {/* Bookmark button */}
                  <button
                    onClick={e => toggleBookmark(e, t._id)}
                    style={{
                      position: "absolute", top: 12, right: 12,
                      width: 32, height: 32, borderRadius: "50%",
                      background: "rgba(255,255,255,0.15)", border: "none",
                      cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                      backdropFilter: "blur(8px)"
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24"
                      fill={bookmarked[t._id] ? "#D4FF00" : "none"}
                      stroke={bookmarked[t._id] ? "#D4FF00" : "#fff"} strokeWidth="2">
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                    </svg>
                  </button>
                </div>

                {/* Card Body */}
                <div style={{ padding: "14px 16px 16px" }}>
                  {/* Specialization tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 12 }}>
                    {t.specialization.slice(0, 2).map(s => {
                      const st = SPEC_STYLE[s] || { bg: "#F1F5F9", color: "#475569" }
                      return (
                        <span key={s} style={{
                          background: st.bg, color: st.color,
                          padding: "3px 8px", borderRadius: 4,
                          fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.3
                        }}>{s}</span>
                      )
                    })}
                  </div>

                  {/* Scheduler & Price Row */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>Mulai dari</div>
                      <div style={{ fontSize: 16, fontWeight: 900, color: "var(--primary)" }}>
                        Rp {(t.pricePerSession || 150000).toLocaleString("id-ID")}
                        <span style={{ fontSize: 10, fontWeight: 500, color: "var(--muted)" }}>/sesi</span>
                      </div>
                    </div>
                    {/* Toggle switch style availability */}
                    <div style={{
                      background: "#D4FF00", borderRadius: 99,
                      padding: "5px 10px", fontSize: 10, fontWeight: 800, color: "#0A0F1E",
                      display: "flex", alignItems: "center", gap: 4
                    }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(10,15,30,0.4)" }} />
                      TERSEDIA
                    </div>
                  </div>

                  {/* Booking Button */}
                  <button
                    onClick={e => { e.stopPropagation(); navigate("/booking", { state: { trainerId: t._id } }) }}
                    style={{
                      width: "100%", padding: "10px",
                      background: "#1B264F", color: "#fff",
                      border: "none", borderRadius: 8,
                      fontFamily: "'Inter', sans-serif", fontWeight: 800, fontSize: 11,
                      cursor: "pointer", letterSpacing: 0.5, textTransform: "uppercase",
                      transition: "background 0.15s"
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = "#253570"}
                    onMouseLeave={e => e.currentTarget.style.background = "#1B264F"}
                  >
                    BOOKING TRAINER INI
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Load More */}
      <div style={{ textAlign: "center" }}>
        <button style={{
          background: "none", border: "none", cursor: "pointer",
          fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 13,
          color: "#1B264F", display: "inline-flex", gap: 6, alignItems: "center",
          padding: "12px 24px", borderRadius: 8,
          transition: "background 0.15s"
        }}
          onMouseEnter={e => e.currentTarget.style.background = "#F1F5F9"}
          onMouseLeave={e => e.currentTarget.style.background = "none"}
        >
          Lihat Lebih Banyak Pelatih
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
          </svg>
        </button>
      </div>
    </div>
  )
}