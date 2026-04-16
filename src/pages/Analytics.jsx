import { useQuery } from "convex/react"
import { api } from "../../convex/_generated/api"
import { useNavigate } from "react-router-dom"

export default function Analytics({ user }) {
  const navigate = useNavigate()
  const currentUserId = user?._id || user?.id
  const stats = useQuery(api.analytics.getPerformanceStats, currentUserId ? { userId: currentUserId } : "skip")
  
  if (stats === undefined) return (
    <div style={{ padding: 80, textAlign: "center" }}>
      <div style={{ fontSize: 40, marginBottom: 16 }}>⚡</div>
      <div style={{ fontWeight: 900, fontSize: 18, color: "var(--primary)", marginBottom: 8 }}>Menghitung Metrik Performa Elit...</div>
      <div style={{ color: "var(--muted)", fontSize: 13 }}>Mengakses infrastruktur analitik anda</div>
    </div>
  )
  if (stats === null) return (
    <div style={{ padding: 80, textAlign: "center" }}>
      <div style={{ fontSize: 40, marginBottom: 16 }}>⚠️</div>
      <div style={{ fontWeight: 900, fontSize: 18, color: "#EF4444", marginBottom: 8 }}>Gagal Memuat Data</div>
      <div style={{ color: "var(--muted)", fontSize: 13 }}>Silakan kembali ke dashboard dan coba lagi.</div>
      <button onClick={() => navigate("/dashboard")} className="btn btn-primary" style={{ marginTop: 24, padding: "12px 24px" }}>KEMBALI</button>
    </div>
  )

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Header */}
      <div style={{ marginBottom: 40, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 2, marginBottom: 8 }}>PERFORMANCE ENGINE</div>
          <h1 style={{ fontSize: 40, fontWeight: 900, lineHeight: 1, letterSpacing: -1 }}>
            ANALISIS DATA<br />
            <span style={{ color: "var(--accent-blue)" }}>BIOMETRIK &amp; VOLUME</span>
          </h1>
        </div>
        <div style={{ textAlign: "right" }}>
          <button className="btn btn-outline" onClick={() => navigate("/dashboard")}>KEMBALI KE DASHBOARD</button>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 40 }}>
        {[
          { label: "TOTAL VOLUME", value: `${(stats.totalVolume / 1000).toFixed(1)}T`, sub: "Tonase kumulatif", icon: "🏋️" },
          { label: "AVG INTENSITY", value: `${stats.averageIntensity.toFixed(1)}`, sub: "Skala RPE rata-rata", icon: "🔥" },
          { label: "SESSION COUNT", value: stats.totalWorkouts, sub: "Sesi terverifikasi", icon: "📊" },
          { label: "ELITE STATUS", value: "TOP 2%", sub: "Peringkat Global", icon: "🏆" },
        ].map(s => (
          <div key={s.label} className="card" style={{ border: "none", padding: 24, background: "#fff" }}>
            <div style={{ fontSize: 24, marginBottom: 12 }}>{s.icon}</div>
            <div style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", letterSpacing: 1 }}>{s.label}</div>
            <div style={{ fontSize: 32, fontWeight: 900, margin: "8px 0" }}>{s.value}</div>
            <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 32 }}>
        {/* Progress Chart Placeholder (Premium Look with CSS) */}
        <div className="card" style={{ border: "none", padding: 32, background: "#fff" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
            <h3 style={{ fontSize: 18, fontWeight: 900 }}>PROGRES VOLUME BULANAN</h3>
            <div style={{ display: "flex", gap: 4 }}>
              {["1M", "3M", "6M", "ALL"].map(t => (
                <button key={t} style={{ border: "none", background: t === "3M" ? "var(--primary)" : "transparent", color: t === "3M" ? "#fff" : "var(--muted)", padding: "4px 10px", borderRadius: 4, fontSize: 10, fontWeight: 800, cursor: "pointer" }}>{t}</button>
              ))}
            </div>
          </div>
          
          <div style={{ height: 200, display: "flex", alignItems: "flex-end", gap: 20, paddingBottom: 20, borderBottom: "1px solid var(--border)" }}>
            {stats.monthlyProgress.map(m => (
              <div key={m.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                <div style={{ width: "100%", height: `${(m.volume / 3000) * 100}%`, background: "linear-gradient(to top, var(--primary), var(--accent-blue))", borderRadius: "4px 4px 0 0", position: "relative" }}>
                   <div style={{ position: "absolute", top: -20, left: "50%", transform: "translateX(-50%)", fontSize: 10, fontWeight: 800 }}>{m.volume}kg</div>
                </div>
                <div style={{ fontSize: 11, fontWeight: 800, color: "var(--muted)" }}>{m.month.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights Panel */}
        <div className="card" style={{ border: "none", background: "#0A0F1E", color: "#fff", padding: 32 }}>
          <h3 style={{ fontSize: 18, fontWeight: 900, marginBottom: 24, color: "var(--accent)" }}>AI BIOMETRIC INSIGHTS</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {stats.recentInsights.length === 0 ? (
                <div style={{ padding: "20px", background: "rgba(255,255,255,0.05)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)" }}>
                    <div style={{ color: "var(--accent-blue)", fontWeight: 800, fontSize: 13, marginBottom: 4 }}>DATA SEDANG DIKUMPULKAN</div>
                    <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>Lakukan 3 sesi latihan lagi untuk membuka analisis pola recovery AI.</p>
                </div>
            ) : stats.recentInsights.map(insight => (
                <div key={insight._id} style={{ padding: "20px", background: "rgba(255,255,255,0.05)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)" }}>
                    <div style={{ color: "var(--accent-blue)", fontWeight: 800, fontSize: 13, marginBottom: 4 }}>{insight.title.toUpperCase()}</div>
                    <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>{insight.content}</p>
                </div>
            ))}
            
            <div style={{ marginTop: "auto", paddingTop: 20 }}>
                <div style={{ fontSize: 10, color: "var(--muted)", fontWeight: 800, marginBottom: 12 }}>PREDIKSI PERFORMA</div>
                <div style={{ height: 60, background: "rgba(255,255,255,0.03)", borderRadius: 8, display: "flex", alignItems: "center", padding: "0 16px", gap: 12 }}>
                    <div style={{ fontSize: 20 }}>📈</div>
                    <div style={{ fontSize: 12, fontWeight: 700 }}>Estimasi kenaikan 1RM Squad: <span style={{ color: "var(--success)" }}>+5.2kg</span> minggu depan.</div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
