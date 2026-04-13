import { useQuery } from "convex/react"
import { api } from "../../convex/_generated/api"
import { useNavigate } from "react-router-dom"

const GOAL_LABELS = { muscle_gain: "Muscle Gain", weight_loss: "Weight Loss", endurance: "Endurance", flexibility: "Flexibility" }
const LEVEL_LABELS = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" }

export default function Home({ user }) {
  const navigate = useNavigate()
  const upcoming = useQuery(api.booking.getUpcomingBooking, { userId: user?._id || user?.id })

  const firstName = user?.name?.split(" ")[0] || "Bagus"
  const lastName = user?.name?.split(" ")[1] || "Setiawan"
  const goalLabel = GOAL_LABELS[user?.fitnessGoal] || "MUSCLE GAIN"

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "short" }).toUpperCase();
  }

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

            <button className="btn btn-accent" style={{
              alignSelf: "flex-start",
              padding: "10px 16px",
              fontSize: 11,
              fontWeight: 800,
              textTransform: "uppercase"
            }}>
              REKOMENDASI PINTAR AI <span style={{ marginLeft: 4 }}>⚡</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid-3" style={{ marginBottom: 48 }}>
        <div className="card" style={{ padding: 24, border: "none", background: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ fontSize: 20 }}>⏱️</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>DURASI</div>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontSize: 32, fontWeight: 900 }}>420</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: "var(--muted)" }}>Menit</span>
          </div>
          <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>Total latihan minggu ini</div>
        </div>

        <div className="card" style={{ padding: 24, border: "none", background: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ fontSize: 20 }}>🔥</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>ENERGY</div>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontSize: 32, fontWeight: 900 }}>12.4k</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: "var(--muted)" }}>kcal</span>
          </div>
          <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>Kalori terbakar bulan ini</div>
        </div>

        <div className="card" style={{ padding: 24, border: "none", background: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ fontSize: 20 }}>🏋️</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>VOLUME</div>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontSize: 32, fontWeight: 900 }}>5.2</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: "var(--muted)" }}>Ton</span>
          </div>
          <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>Total angkatan hari ini</div>
        </div>
      </div>

      {/* Next Session Section */}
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

        <div className="card" style={{ padding: 0, overflow: "hidden", display: "flex", border: "none", background: "#fff" }}>
          <div style={{ width: 80, background: "var(--primary)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#fff", padding: "16px 0" }}>
            <div style={{ fontSize: 24, fontWeight: 900 }}>24</div>
            <div style={{ fontSize: 11, fontWeight: 700 }}>OKT</div>
          </div>

          <div style={{ width: 220, position: "relative" }}>
            <img src="/images/trainer_1.png" alt="Trainer" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>

          <div style={{ flex: 1, padding: 32, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              <span style={{ background: "var(--primary)", color: "#fff", padding: "4px 10px", borderRadius: 4, fontSize: 10, fontWeight: 800 }}>STRENGTH</span>
              <span style={{ background: "#F1F5F9", color: "var(--muted)", padding: "4px 10px", borderRadius: 4, fontSize: 10, fontWeight: 800 }}>90 MENIT</span>
            </div>

            <h3 style={{ fontSize: 22, fontWeight: 900, marginBottom: 12, color: "#0D1321", lineHeight: 1.2 }}>
              HEAVY PUSH DAY: CHEST & TRICEPS
            </h3>

            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6, marginBottom: 16, maxWidth: 460 }}>
              Fokus pada pengembangan kekuatan maksimal melalui compound movements. Dipandu oleh Pelatih Elit Andre Kurniawan.
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ display: "flex", marginLeft: 4 }}>
                {[1, 2, 3].map(i => (
                  <div key={i} style={{
                    width: 24, height: 24, borderRadius: "50%", border: "2px solid #fff",
                    background: "#CBD5E1", marginLeft: i === 1 ? 0 : -8
                  }} />
                ))}
                <div style={{
                  width: 24, height: 24, borderRadius: "50%", border: "2px solid #fff",
                  background: "#F1F5F9", color: "var(--muted)", fontSize: 8, fontWeight: 800,
                  display: "flex", alignItems: "center", justifyContent: "center", marginLeft: -8
                }}>+12</div>
              </div>
              <span style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>TERGABUNG DALAM SESI INI</span>
            </div>
          </div>

          <div style={{ width: 100, display: "flex", alignItems: "center", justifyContent: "center", background: "#F8FAFC" }}>
            <button style={{
              width: 48, height: 48, borderRadius: 8, background: "#0E1A3D", color: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: "none"
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button style={{
        position: "fixed",
        bottom: 30,
        right: 30,
        width: 56,
        height: 56,
        borderRadius: 8,
        background: "var(--accent)",
        color: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 10px 20px rgba(212,255,0,0.3)",
        border: "none",
        cursor: "pointer",
        zIndex: 100
      }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      </button>
    </div>
  )
}
