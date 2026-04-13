import { useState } from "react"
import { useMutation } from "convex/react"
import { api } from "../../convex/_generated/api"

export default function Login({ onLogin }) {
    const [tab, setTab] = useState("login")
    const [email, setEmail] = useState("")
    const [password, setPw] = useState("")
    const [name, setName] = useState("")
    const [goal, setGoal] = useState("muscle_gain")
    const [level, setLevel] = useState("beginner")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const doLogin = useMutation(api.users.login)
    const doRegister = useMutation(api.users.register)
    const seed = useMutation(api.trainers.seedTrainers)

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            // Seed data if first time
            await seed()

            const res = await doLogin({ email, password })
            if (res.status === "success") {
                setError("")
                onLogin(res.user)
            } else {
                setError(res.message)
            }
        } catch (err) {
            setError("Gagal terhubung ke database. Pastikan npx convex dev berjalan.")
        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async (e) => {
        e.preventDefault()
        if (!name || !email || !password) { setError("Lengkapi semua kolom"); return }
        setLoading(true)
        try {
            const res = await doRegister({ name, email, password, fitnessGoal: goal, fitnessLevel: level })
            if (res.status === "success") {
                setError("")
                onLogin(res.user)
            } else {
                setError(res.message)
            }
        } catch (err) {
            setError("Gagal melakukan registrasi")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                {/* Logo */}
                <div className="auth-logo">
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 16 }}>
                        <div style={{ width: 38, height: 38, background: "#D4FF00", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A0F1E">
                                <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
                            </svg>
                        </div>
                        <div>
                            <div style={{ fontWeight: 800, fontSize: 20, color: "#fff", letterSpacing: -0.5 }}>GerakIn</div>
                            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: 1 }}>Elite Performance</div>
                        </div>
                    </div>
                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, lineHeight: 1.5 }}>
                        Platform booking personal trainer & manajemen fitness terpadu.
                    </p>
                </div>

                {/* Tab Switch */}
                <div style={{ display: "flex", background: "rgba(255,255,255,0.05)", borderRadius: 8, padding: 3, marginBottom: 24 }}>
                    {["login", "daftar"].map(t => (
                        <button key={t} onClick={() => { setTab(t); setError("") }} style={{
                            flex: 1, padding: "9px", borderRadius: 6, border: "none", cursor: "pointer",
                            fontWeight: 600, fontSize: 13, fontFamily: "'Inter',sans-serif",
                            background: tab === t ? "#fff" : "transparent",
                            color: tab === t ? "var(--primary)" : "rgba(255,255,255,0.4)",
                            textTransform: "capitalize",
                            transition: "all 0.15s",
                        }}>
                            {t === "login" ? "Masuk" : "Daftar"}
                        </button>
                    ))}
                </div>

                {tab === "login" ? (
                    <form onSubmit={handleLogin}>
                        <label className="auth-label">Email</label>
                        <input className="auth-input" type="email" placeholder="email@domain.com"
                            value={email} onChange={e => setEmail(e.target.value)} required />
                        <label className="auth-label">Password</label>
                        <input className="auth-input" type="password" placeholder="••••••••"
                            value={password} onChange={e => setPw(e.target.value)} required />
                        {error && <div style={{ color: "#FCA5A5", fontSize: 12, marginBottom: 12 }}>{error}</div>}
                        <button type="submit" disabled={loading} className="btn btn-accent btn-full" style={{ marginTop: 4, padding: "12px" }}>
                            {loading ? "MEMPROSES..." : "MASUK"}
                        </button>
                        <div style={{ marginTop: 16, padding: "10px 12px", background: "rgba(212,255,0,0.06)", borderRadius: 8, border: "1px solid rgba(212,255,0,0.15)" }}>
                            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginBottom: 4 }}>AKUN DEMO:</div>
                            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>👤 User: rizky@gerakin.com / rizky123</div>
                            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>🛡️ Admin: admin@gerakin.com / admin123</div>
                        </div>
                    </form>
                ) : (
                    <form onSubmit={handleRegister}>
                        <label className="auth-label">Nama Lengkap</label>
                        <input className="auth-input" type="text" placeholder="Nama kamu"
                            value={name} onChange={e => setName(e.target.value)} required />
                        <label className="auth-label">Email</label>
                        <input className="auth-input" type="email" placeholder="email@domain.com"
                            value={email} onChange={e => setEmail(e.target.value)} required />
                        <label className="auth-label">Password</label>
                        <input className="auth-input" type="password" placeholder="Minimal 6 karakter"
                            value={password} onChange={e => setPw(e.target.value)} required />
                        <label className="auth-label" style={{ marginTop: 4 }}>Target Fitness</label>
                        <select className="auth-input" value={goal} onChange={e => setGoal(e.target.value)} style={{ cursor: "pointer" }}>
                            <option value="muscle_gain">Muscle Gain</option>
                            <option value="weight_loss">Weight Loss</option>
                            <option value="endurance">Endurance</option>
                            <option value="flexibility">Flexibility</option>
                        </select>
                        <label className="auth-label">Level Fitness</label>
                        <select className="auth-input" value={level} onChange={e => setLevel(e.target.value)} style={{ cursor: "pointer" }}>
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                        </select>
                        {error && <div style={{ color: "#FCA5A5", fontSize: 12, marginBottom: 12 }}>{error}</div>}
                        <button type="submit" disabled={loading} className="btn btn-accent btn-full" style={{ marginTop: 4, padding: "12px" }}>
                            {loading ? "MEMPROSES..." : "DAFTAR SEKARANG"}
                        </button>
                    </form>
                )}
            </div>
        </div>
    )
}
