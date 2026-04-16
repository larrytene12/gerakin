import { useQuery } from "convex/react"
import { api } from "../../convex/_generated/api"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

const STATUS_CFG = {
  upcoming: { label: "Upcoming", color: "#F59E0B" },
  confirmed: { label: "Confirmed", color: "#3B82F6" },
  completed: { label: "Selesai", color: "#10B981" },
  cancelled: { label: "Dibatalkan", color: "#EF4444" },
  pending: { label: "Pending", color: "#F59E0B" },
}

export default function Dashboard({ user }) {
  const navigate = useNavigate()
  const userId = user?._id || user?.id
  const bookings = useQuery(api.booking.getMyBookings, userId ? { userId } : "skip") || []
  const logs = useQuery(api.workouts.getUserWorkouts, userId ? { userId } : "skip") || []

  const [tab, setTab] = useState("semua")
  const filtered = tab === "semua" ? bookings : bookings.filter(b => b.status === tab)

  // Level Logic
  const points = user?.points || 0
  const level = points < 500 ? "BEGINNER" : points < 1500 ? "SPARTAN" : "ELITE ATHLETE"
  const nextMilestone = points < 500 ? 500 : points < 1500 ? 1500 : 5000
  const progressPercent = (points / nextMilestone) * 100

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Dashboard Hero Header */}
      <div style={{ marginBottom: 40, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontSize: 40, fontWeight: 900, lineHeight: 1, letterSpacing: -1 }}>
            DASHBOARD<br />
            <span style={{ color: "var(--accent-blue)" }}>UNIT PERFORMANCE</span>
          </h1>
          <div style={{ width: 60, height: 6, background: "var(--accent)", marginTop: 16, borderRadius: 3 }} />
        </div>
        <div style={{ textAlign: "right", background: "var(--primary)", color: "#fff", padding: "16px 24px", borderRadius: 16 }}>
          <div style={{ fontSize: 10, fontWeight: 900, color: "var(--accent)", letterSpacing: 2 }}>CURRENT RANK</div>
          <div style={{ fontSize: 24, fontWeight: 900 }}>{level}</div>
          <div style={{ marginTop: 8, height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 2, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progressPercent}%`, background: "var(--accent)" }} />
          </div>
          <div style={{ fontSize: 9, marginTop: 6, opacity: 0.6 }}>{points} / {nextMilestone} XP</div>
        </div>
      </div>

      {/* Metrics Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 40 }}>
        {[
          { label: "ELITE POINTS", value: points.toLocaleString(), sub: "XP Terkumpul", color: "var(--accent-blue)" },
          { label: "SESI SELESAI", value: bookings.filter(b => b.status === "completed").length.toString(), sub: "Pencapaian latihan", color: "#10B981" },
          { label: "ACTIVE GRIND", value: logs.length.toString(), sub: "Log latihan tersimpan", color: "var(--primary)" },
        ].map(m => (
          <div key={m.label} style={{
            background: "#fff", padding: "32px", borderRadius: 20,
            boxShadow: "0 4px 25px rgba(0,0,0,0.02)", border: "1px solid var(--border)"
          }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", letterSpacing: 1, marginBottom: 16 }}>{m.label}</div>
            <div style={{ fontSize: 40, fontWeight: 900, color: m.color, lineHeight: 1, marginBottom: 8 }}>{m.value}</div>
            <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{m.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 32, alignItems: "start" }}>
        {/* Main Section: History */}
        <div className="card" style={{ border: "none", padding: 32 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
            <h2 style={{ fontSize: 20, fontWeight: 900 }}>RIWAYAT & AKSI</h2>
            <div style={{ display: "flex", gap: 8 }}>
              {["semua", "upcoming", "completed"].map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  style={{
                    background: tab === t ? "var(--primary)" : "#F1F5F9",
                    color: tab === t ? "#fff" : "var(--muted)",
                    border: "none", padding: "6px 16px", borderRadius: 99,
                    fontSize: 11, fontWeight: 800, cursor: "pointer", textTransform: "uppercase"
                  }}
                >
                  {t === "semua" ? "Semua" : t === "upcoming" ? "Terdekat" : "Selesai"}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px 0", color: "var(--muted)" }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>🏋️</div>
              <div style={{ fontWeight: 800 }}>Belum ada aktivitas</div>
              <div style={{ fontSize: 13 }}>Mulai latihan pertama Anda hari ini!</div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {filtered.map(b => {
                const cfg = STATUS_CFG[b.status] || { label: b.status, color: "#64748B" }
                const isLogged = logs.some(l => l.bookingId === b._id)
                return (
                  <div key={b._id} style={{
                    padding: "24px", borderRadius: 16, background: "#F8FAFC",
                    border: "1px solid #F1F5F9"
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 20 }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: "50%", background: "#1B264F", color: "#fff",
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900
                      }}>
                        {b.trainer?.name?.split(" ").map(n => n[0]).join("") || "?"}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 800, fontSize: 15, color: "var(--text)" }}>{b.trainer?.name || "Premium Trainer"}</div>
                        <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 700, marginTop: 2 }}>
                          {b.sessionType.toUpperCase()} · {new Date(b.date).toLocaleDateString("id-ID", { day: "numeric", month: "long" })}
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{
                          fontSize: 9, fontWeight: 900, color: cfg.color,
                          background: `${cfg.color}15`, padding: "4px 8px", borderRadius: 6,
                          textTransform: "uppercase"
                        }}>
                          {cfg.label}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: 12, borderTop: "1px solid #E2E8F0", paddingTop: 20 }}>
                      <button
                        onClick={() => navigate("/messages")}
                        style={{ flex: 1, padding: "10px", borderRadius: 8, border: "1px solid var(--border)", background: "#fff", fontSize: 11, fontWeight: 800, cursor: "pointer" }}
                      >
                        CHAT PELATIH
                      </button>
                      {b.status === "completed" && !isLogged && (
                        <button
                          onClick={() => navigate(`/workout-log/${b._id}`)}
                          style={{ flex: 1.5, padding: "10px", borderRadius: 8, border: "none", background: "var(--primary)", color: "var(--accent)", fontSize: 11, fontWeight: 900, cursor: "pointer" }}
                        >
                          CATAT LOG LATIHAN (+50 XP)
                        </button>
                      )}
                      {isLogged && (
                        <div style={{ flex: 1.5, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: "var(--success)", fontSize: 11, fontWeight: 800 }}>
                          <span>✓ LOG TERSIMPAN</span>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Sidebar: Recent Logs & AI */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Recent Workout Logs */}
          <div className="card" style={{ border: "none", padding: 24 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", letterSpacing: 1, marginBottom: 20 }}>LOG TERAKHIR</div>
            {logs.length === 0 ? (
              <div style={{ fontSize: 12, color: "var(--muted)", textAlign: "center", padding: "20px 0" }}>Belum ada log latihan.</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {logs.slice(0, 3).map(l => (
                  <div key={l._id} style={{ borderLeft: "3px solid var(--accent-blue)", paddingLeft: 12 }}>
                    <div style={{ fontSize: 13, fontWeight: 800 }}>{l.title}</div>
                    <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 2 }}>{l.exercises.length} Gerakan · Intel: {l.intensity}/10</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* AI Performance Insight */}
          <div className="card" style={{ background: "#0A0F1E", color: "#fff", border: "none", padding: 24, position: "relative" }}>
            <div style={{
              position: "absolute", top: 12, right: 12,
              width: 32, height: 32, borderRadius: "50%",
              background: "rgba(212,255,0,0.1)", color: "var(--accent)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16
            }}>⚡</div>
            <div style={{ fontSize: 9, fontWeight: 900, color: "var(--accent)", marginBottom: 16, letterSpacing: 1 }}>DATA-DRIVEN INSIGHT</div>
            <p style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.5, marginBottom: 16 }}>
              {points > 500 ? "Consistency Anda di atas rata-rata! Mempertahankan ritme ini akan membawa Anda ke rank SPARTAN dalam 2 minggu." :
                "Lakukan 1 log latihan lagi hari ini untuk membuka badge 'Consistency Warrior'."}
            </p>
            <button 
              onClick={() => navigate("/analysis")}
              style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "10px", borderRadius: 8, fontSize: 10, fontWeight: 800, cursor: "pointer" }}
            >
              LIHAT ANALISA LENGKAP
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}