import { useState } from "react"
import { useMutation } from "convex/react"
import { api } from "../../convex/_generated/api"

const GOAL_LABELS = { muscle_gain: "Muscle Gain", weight_loss: "Weight Loss", endurance: "Endurance", flexibility: "Flexibility" }
const LEVEL_LABELS = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" }
const TIME_LABELS = { morning: "Pagi", afternoon: "Siang", evening: "Sore" }

export default function Profil({ user, onLogout }) {
  const update = useMutation(api.users.updateProfil)
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    fitnessGoal: user?.fitnessGoal || "weight_loss",
    fitnessLevel: user?.fitnessLevel || "intermediate",
    preferredTime: user?.preferredTime || "morning",
  })

  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)
  const initials = (form.name || "User").split(" ").filter(Boolean).map(n => n[0]).slice(0, 2).join("").toUpperCase() || "BZ"

  const handleSave = async () => {
    setLoading(true)
    try {
      await update({
        userId: user._id || user.id,
        name: form.name,
        fitnessGoal: form.fitnessGoal,
        fitnessLevel: form.fitnessLevel,
        preferredTime: form.preferredTime
      })
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch (err) {
      alert("Gagal menyimpan: " + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Profile Header */}
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontSize: 40, fontWeight: 900, lineHeight: 1, letterSpacing: -1 }}>
          PENGATURAN<br />
          <span style={{ color: "var(--accent-blue)" }}>PROFIL ELITE</span>
        </h1>
        <div style={{ width: 60, height: 6, background: "var(--accent)", marginTop: 16, borderRadius: 3 }} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 32, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Main Info Card */}
          <div className="card" style={{ border: "none", padding: 32 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 32 }}>
              <div style={{
                width: 80, height: 80, borderRadius: "50%", background: "#1B264F", color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 900
              }}>
                {initials}
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: "var(--muted)", letterSpacing: 1, marginBottom: 4 }}>DATA PERSONAL</div>
                <h2 style={{ fontSize: 24, fontWeight: 900, color: "var(--text)" }}>{form.name}</h2>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{form.email} · ID Member: {user?._id?.slice(-6).toUpperCase()}</div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 32 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: "var(--muted)", letterSpacing: 1, marginBottom: 8 }}>NAMA LENGKAP</div>
                <input
                  className="input"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  style={{ background: "#F1F5F9", border: "none", fontWeight: 700 }}
                />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: "var(--muted)", letterSpacing: 1, marginBottom: 8 }}>EMAIL</div>
                <input
                  className="input"
                  value={form.email}
                  disabled
                  style={{ background: "#F1F5F9", border: "none", fontWeight: 700, opacity: 0.6 }}
                />
              </div>
            </div>

            <h3 style={{ fontSize: 11, fontWeight: 800, color: "var(--muted)", letterSpacing: 1, marginBottom: 20, paddingTop: 20, borderTop: "1px solid var(--border)" }}>
              PREFERENSI LATIHAN
            </h3>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: "var(--muted)", letterSpacing: 1, marginBottom: 8 }}>TARGET UTAMA</div>
                <select
                  className="select"
                  value={form.fitnessGoal}
                  onChange={e => setForm(f => ({ ...f, fitnessGoal: e.target.value }))}
                  style={{ background: "#F1F5F9", border: "none", fontWeight: 700 }}
                >
                  {Object.entries(GOAL_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: "var(--muted)", letterSpacing: 1, marginBottom: 8 }}>LEVEL SAAT INI</div>
                <select
                  className="select"
                  value={form.fitnessLevel}
                  onChange={e => setForm(f => ({ ...f, fitnessLevel: e.target.value }))}
                  style={{ background: "#F1F5F9", border: "none", fontWeight: 700 }}
                >
                  {Object.entries(LEVEL_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 40 }}>
              <button
                className="btn btn-primary"
                onClick={handleSave}
                disabled={loading}
                style={{ padding: "12px 24px", minWidth: 160, borderRadius: 12, fontWeight: 900 }}
              >
                {loading ? "MENYIMPAN..." : saved ? "BERHASIL DISIMPAN" : "SIMPAN PERUBAHAN"}
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar help */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div className="card" style={{ background: "#0A0F1E", color: "#fff", border: "none", padding: 24 }}>
            <div style={{ color: "var(--accent)", fontSize: 10, fontWeight: 900, letterSpacing: 1, marginBottom: 12 }}>PRO MEMBER</div>
            <p style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.5, marginBottom: 20 }}>
              Sebagai member Pro, Anda memiliki akses prioritas ke trainer elite dan analisis AI mendalam.
            </p>
            <div style={{ height: 1, background: "rgba(255,255,255,0.1)", marginBottom: 20 }} />
            <button
              onClick={onLogout}
              style={{
                width: "100%", background: "none", border: "1px solid rgba(255,255,255,0.2)",
                color: "#EF4444", padding: "12px", borderRadius: 8, cursor: "pointer",
                fontWeight: 800, fontSize: 12
              }}>
              LOGOUT DARI SISTEM
            </button>
          </div>

          <div className="card" style={{ border: "none", padding: 24 }}>
            <h4 style={{ fontSize: 13, fontWeight: 900, marginBottom: 16 }}>HISTORI AKUN</h4>
            <div style={{ fontSize: 12, color: "var(--muted)", display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Daftar sejak:</span>
                <span style={{ fontWeight: 800, color: "var(--text)" }}>Jan 2026</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Tipe Akun:</span>
                <span style={{ fontWeight: 800, color: "var(--primary)" }}>Elite Performance</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Lokasi:</span>
                <span style={{ fontWeight: 800, color: "var(--text)" }}>Jakarta, ID</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}