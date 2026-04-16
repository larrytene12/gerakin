import { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useQuery, useMutation } from "convex/react"
import { api } from "../../convex/_generated/api"

const SESSION_TYPES = ["Personal Training", "Group Training", "Online Coaching"]

const SLOTS = [
  { time: "07:00", period: "morning" }, { time: "08:30", period: "morning" },
  { time: "10:00", period: "morning" }, { time: "11:30", period: "morning" },
  { time: "13:00", period: "afternoon" }, { time: "14:30", period: "afternoon" },
  { time: "16:00", period: "afternoon" }, { time: "17:30", period: "evening" },
  { time: "19:00", period: "evening" }, { time: "20:30", period: "evening" },
]

const DAYS_LABELS = ["MIN", "SEN", "SEL", "RAB", "KAM", "JUM", "SAB"]

const GOAL_MAP = {
  muscle_gain: ["Strength", "Bodybuilding", "Powerlifting"],
  weight_loss: ["HIIT", "Cardio", "Boxing"],
  endurance: ["Running", "Cardio", "HIIT"],
  flexibility: ["Yoga", "Pilates", "Flexibility"]
}

function getWeekDays() {
  const days = []
  const today = new Date()
  for (let i = 0; i < 7; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    days.push({
      date: d.getDate(),
      month: d.toLocaleString("id-ID", { month: "short" }).toUpperCase(),
      dayShort: DAYS_LABELS[d.getDay()],
      fullDate: d.toISOString().split("T")[0],
    })
  }
  return days
}

export default function Booking({ user }) {
  const navigate = useNavigate()
  const location = useLocation()
  const trainerIdFromState = location.state?.trainerId

  const trainers = useQuery(api.trainers.getActiveTrainers) || []
  const create = useMutation(api.booking.createBooking)

  const [selectedTrainer, setSelectedTrainer] = useState(null)
  const [selectedDayIdx, setSelectedDayIdx] = useState(0)
  const [selectedSlot, setSelectedSlot] = useState("")
  const [sessionType, setSessionType] = useState(SESSION_TYPES[0])
  const [notes, setNotes] = useState("")
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)

  // AI Recommendation Logic
  const recommendedTrainers = trainers.filter(t =>
    t.specialization.some(spec => GOAL_MAP[user?.fitnessGoal]?.includes(spec))
  ).slice(0, 3)

  useEffect(() => {
    if (trainerIdFromState && trainers.length > 0) {
      const found = trainers.find(t => t._id === trainerIdFromState)
      if (found) setSelectedTrainer(found)
    } else if (!selectedTrainer && recommendedTrainers.length > 0) {
      setSelectedTrainer(recommendedTrainers[0])
    } else if (!selectedTrainer && trainers.length > 0) {
      setSelectedTrainer(trainers[0])
    }
  }, [trainers, trainerIdFromState, recommendedTrainers])

  const weekDays = getWeekDays()
  const selectedDay = weekDays[selectedDayIdx]
  const total = selectedTrainer?.pricePerSession || 150000

  const handleConfirm = async () => {
    if (!selectedSlot || !selectedTrainer) return
    setLoading(true)
    try {
      await create({
        userId: user._id || user.id,
        trainerId: selectedTrainer._id,
        date: selectedDay.fullDate,
        timeSlot: selectedSlot,
        duration: 90,
        sessionType: sessionType,
        notes: notes,
        price: total
      })
      setDone(true)
    } catch (err) {
      alert("Gagal melakukan booking: " + err.message)
    } finally {
      setLoading(false)
    }
  }

  if (done) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "70vh" }}>
      <div style={{
        textAlign: "center",
        background: "#fff",
        padding: "60px 40px",
        borderRadius: 24,
        boxShadow: "0 20px 50px rgba(27,38,79,0.1)",
        maxWidth: 480
      }}>
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          background: "var(--accent)", color: "#000",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 24px", fontSize: 40
        }}>⚡</div>
        <h2 style={{ fontWeight: 900, fontSize: 32, letterSpacing: -1, marginBottom: 12, color: "var(--primary)" }}>BOOKING BERHASIL!</h2>
        <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.6, marginBottom: 32 }}>
          Latihan Anda dengan <strong style={{ color: "var(--text)" }}>{selectedTrainer?.name}</strong> telah dijadwalkan. Kami menyesuaikan ini dengan habit performa Anda.
        </p>
        <div style={{ background: "#F1F5F9", padding: 20, borderRadius: 12, marginBottom: 32, textAlign: "left" }}>
          <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 700, textTransform: "uppercase", marginBottom: 8 }}>Ringkasan Sesi Elite:</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>Tanggal</div>
              <div style={{ fontWeight: 800 }}>{selectedDay.date} {selectedDay.month} 2026</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>Waktu</div>
              <div style={{ fontWeight: 800 }}>{selectedSlot} WIB</div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn btn-outline btn-full" onClick={() => { setDone(false); setSelectedSlot("") }}>Booking Baru</button>
          <button className="btn btn-primary btn-full" onClick={() => navigate("/dashboard")}>Ke Dashboard</button>
        </div>
      </div>
    </div>
  )

  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ marginBottom: 40, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <h1 style={{ fontSize: 40, fontWeight: 900, lineHeight: 1, letterSpacing: -1 }}>
            JADWALKAN<br />
            <span style={{ color: "var(--accent-blue)" }}>OPTIMALISASI TUBUH</span>
          </h1>
          <div style={{ width: 60, height: 6, background: "var(--accent)", marginTop: 16, borderRadius: 3 }} />
        </div>
        <div style={{
          background: "rgba(212,255,0,0.1)", padding: "12px 20px", borderRadius: 12,
          border: "1px solid rgba(212,255,0,0.3)", textAlign: "right"
        }}>
          <div style={{ fontSize: 9, fontWeight: 900, color: "var(--primary)", letterSpacing: 1 }}>HABIT ANALYTICS</div>
          <div style={{ fontSize: 13, fontWeight: 800 }}>Target: {user?.fitnessGoal?.replace("_", " ").toUpperCase()}</div>
          <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>Waktu Favorit: {user?.preferredTime?.toUpperCase()}</div>
        </div>
      </div>

      <div style={{ 
        display: "flex", 
        flexWrap: "wrap",
        gap: 32, 
        alignItems: "start",
        width: "100%"
      }}>
        {/* Main Content */}
        <div style={{ flex: "1 1 600px", display: "flex", flexDirection: "column", gap: 24, minWidth: 0 }}>

          {/* Trainer Selector Overlay with AI Magic */}
          <div className="card" style={{ border: "none", background: "linear-gradient(135deg, #fff 0%, #F8FAFC 100%)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>
                REKOMENDASI PELATIH UNTUK ANDA
              </div>
              <span style={{ fontSize: 10, fontWeight: 900, color: "var(--accent-blue)" }}>BERBASIS TARGET & LEVEL</span>
            </div>

            <div style={{ 
              display: "flex", 
              gap: 12, 
              overflowX: "auto", 
              paddingBottom: 10,
              scrollbarWidth: "none",
              msOverflowStyle: "none"
            }}>
              {trainers.map(t => {
                const isRecommended = recommendedTrainers.some(rt => rt._id === t._id)
                return (
                  <button
                    key={t._id}
                    onClick={() => setSelectedTrainer(t)}
                    style={{
                      minWidth: 150,
                      padding: "20px 16px",
                      borderRadius: 16,
                      border: selectedTrainer?._id === t._id ? "2.5px solid var(--primary)" : "1.1px solid var(--border)",
                      background: selectedTrainer?._id === t._id ? "#fff" : "transparent",
                      cursor: "pointer",
                      textAlign: "center",
                      transition: "all 0.2s ease",
                      position: "relative",
                      boxShadow: selectedTrainer?._id === t._id ? "0 10px 25px rgba(27,38,79,0.1)" : "none"
                    }}
                  >
                    {isRecommended && (
                      <div style={{
                        position: "absolute", top: -8, left: "50%", transform: "translateX(-50%)",
                        background: "var(--accent)", color: "#000", fontSize: 8, fontWeight: 900,
                        padding: "3px 8px", borderRadius: 4, whiteSpace: "nowrap", border: "1.5px solid #fff"
                      }}>PERSONAL MATCH</div>
                    )}
                    <div style={{
                      width: 56, height: 56, borderRadius: "50%", margin: "0 auto 12px",
                      background: isRecommended ? "var(--primary)" : "#E2E8F0",
                      color: isRecommended ? "var(--accent)" : "var(--muted)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 16, fontWeight: 900
                    }}>
                      {(t.name || "Trainer").split(" ").filter(Boolean).map(n => n[0]).join("").toUpperCase()}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: "var(--text)", marginBottom: 4 }}>{(t.name || "T").split(" ")[0]}</div>
                    <div style={{ fontSize: 10, color: "var(--muted)", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                      <span style={{ color: "#F59E0B" }}>★</span> {t.rating}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {/* Calendar Widget */}
            <div className="card" style={{ border: "none" }}>
              <div style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 20 }}>
                PILIH TANGGAL LATIHAN
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8 }}>
                {weekDays.map((d, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedDayIdx(i)}
                    style={{
                      aspectRatio: "1/1.2",
                      borderRadius: 12,
                      border: "none",
                      background: selectedDayIdx === i ? "var(--primary)" : "#F1F5F9",
                      color: selectedDayIdx === i ? "#fff" : "var(--text)",
                      padding: "12px 0",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "space-between",
                      transition: "all 0.15s"
                    }}
                  >
                    <div style={{ fontSize: 10, fontWeight: 700, opacity: selectedDayIdx === i ? 0.7 : 0.4 }}>{d.dayShort}</div>
                    <div style={{ fontSize: 20, fontWeight: 900 }}>{d.date}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot Widget with Smart Highlighting */}
            <div className="card" style={{ border: "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>
                  WAKTU TERSEDIA
                </div>
                {user?.preferredTime && (
                  <span style={{ fontSize: 9, fontWeight: 900, color: "var(--success)" }}>HABIT: {user.preferredTime.toUpperCase()}</span>
                )}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {SLOTS.map(s => {
                  const isPreferred = s.period === user?.preferredTime
                  return (
                    <button
                      key={s.time}
                      onClick={() => setSelectedSlot(s.time)}
                      style={{
                        padding: "12px 16px",
                        borderRadius: 10,
                        border: selectedSlot === s.time ? "2px solid var(--primary)" :
                          isPreferred ? "1.5px dashed var(--success)" : "1px solid var(--border)",
                        background: selectedSlot === s.time ? "#E2E8F0" :
                          isPreferred ? "rgba(34, 197, 94, 0.05)" : "#fff",
                        color: "var(--text)",
                        fontSize: 13,
                        fontWeight: 800,
                        cursor: "pointer",
                        position: "relative",
                        transition: "all 0.15s"
                      }}
                    >
                      {s.time}
                      {isPreferred && !selectedSlot && (
                        <div style={{
                          position: "absolute", top: -6, right: -4,
                          width: 8, height: 8, borderRadius: "50%",
                          background: "var(--success)", border: "2px solid #fff"
                        }} />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Habit-Based Guidelines */}
          <div className="card" style={{ background: "#0A0F1E", color: "#fff", border: "none", padding: "32px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -20, right: -20, opacity: 0.1, transform: "rotate(15deg)" }}>
              <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" /><path d="M13 7h-2v2h2V7zm0 4h-2v6h2v-6z" /></svg>
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 900, marginBottom: 20, color: "var(--accent)" }}>AI PRE-SESSION INSIGHTS</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
              <div style={{ display: "flex", gap: 16 }}>
                <div style={{ color: "var(--accent-blue)", fontSize: 24 }}>💧</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800 }}>Nutrisi Habit</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>
                    {user?.fitnessGoal === "muscle_gain" ? "Konsumsi 25g protein 2 jam sebelum sesi." : "Latihan dalam keadaan perut kosong untuk pembakaran lemak maksimal."}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 16 }}>
                <div style={{ color: "var(--success)", fontSize: 24 }}>🧠</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800 }}>Mental Prep</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>
                    Visualisasikan target {user?.fitnessGoal?.replace("_", " ")} Anda selama 5 menit sebelum tiba.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Summary: Intelligent Analytics */}
        <div style={{ flex: "0 1 340px", position: "sticky", top: 80, minWidth: 320 }}>
          <div className="card" style={{ border: "none", padding: 32, background: "#fff", boxShadow: "0 15px 40px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 28 }}>
              RINGKASAN KONFIGURASI ELITE
            </div>

            {selectedTrainer && (
              <div style={{ display: "flex", gap: 16, marginBottom: 24, alignItems: "center", padding: "16px", background: "#F8FAFC", borderRadius: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#1B264F", color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 900 }}>
                  {(selectedTrainer.name || "T").split(" ").filter(Boolean).map(n => n[0]).join("").toUpperCase()}
                </div>
                <div>
                  <div style={{ fontSize: 10, color: "var(--muted)", fontWeight: 700 }}>PELATIH TERPILIH</div>
                  <div style={{ fontSize: 16, fontWeight: 900 }}>{selectedTrainer.name}</div>
                  <div style={{ fontSize: 10, color: "var(--accent-blue)", fontWeight: 800 }}>COMPATIBILITY: 98%</div>
                </div>
              </div>
            )}

            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 700, marginBottom: 8 }}>OPTIMASI SESI</div>
              <select
                className="select"
                value={sessionType}
                onChange={e => setSessionType(e.target.value)}
                style={{ background: "#F1F5F9", border: "none", fontWeight: 700, height: 48 }}
              >
                {SESSION_TYPES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 700, marginBottom: 8 }}>CATATAN HABIT ANDA</div>
              <textarea
                className="textarea"
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Misal: Saya ingin fokus pada compound movements..."
                style={{ background: "#F1F5F9", border: "none", minHeight: 100, padding: 16 }}
              />
            </div>

            <div style={{ padding: "24px 0", borderTop: "1px dashed var(--border)", marginBottom: 28 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>Biaya Sesi Elite</span>
                <span style={{ fontSize: 13, fontWeight: 800 }}>Rp {total.toLocaleString("id-ID")}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontSize: 15, fontWeight: 900 }}>TOTAL</span>
                <span style={{ fontSize: 24, fontWeight: 900, color: "var(--primary)" }}>Rp {total.toLocaleString("id-ID")}</span>
              </div>
            </div>

            <button
              disabled={!selectedSlot || loading}
              onClick={handleConfirm}
              style={{
                width: "100%", padding: "18px",
                background: (!selectedSlot || loading) ? "#E2E8F0" : "var(--primary)",
                color: (!selectedSlot || loading) ? "#64748B" : "var(--accent)",
                border: "none", borderRadius: 14, fontWeight: 900, cursor: "pointer",
                transition: "all 0.2s ease",
                fontSize: 14,
                letterSpacing: 0.5,
                boxShadow: (!selectedSlot || loading) ? "none" : "0 10px 20px rgba(27,38,79,0.2)"
              }}
            >
              {loading ? "PROSESING..." : "AMANKAN JADWAL SAYA"}
            </button>
            <div style={{ textAlign: "center", marginTop: 16, fontSize: 10, color: "var(--muted)", fontWeight: 600 }}>
              Sistem akan otomatis menyesuaikan kalender Dashboard Anda.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
