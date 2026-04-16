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

            const res = await doLogin({ 
                email: email.trim(), 
                password: password.trim() 
            })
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
            <div className="auth-card" style={{ padding: "48px 40px" }}>
                {/* Logo Branding */}
                <div className="auth-logo">
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 20 }}>
                        <div style={{ 
                            width: 44, 
                            height: 44, 
                            background: "var(--accent)", 
                            borderRadius: 12, 
                            display: "flex", 
                            alignItems: "center", 
                            justifyContent: "center",
                            boxShadow: "0 0 20px rgba(212, 255, 0, 0.3)"
                        }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="#0A0F1E">
                                <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
                            </svg>
                        </div>
                        <div style={{ textAlign: "left" }}>
                            <div style={{ fontWeight: 900, fontSize: 24, color: "#fff", letterSpacing: -1, lineHeight: 1 }}>GerakIn</div>
                            <div style={{ fontSize: 10, color: "var(--accent)", textTransform: "uppercase", letterSpacing: 2, fontWeight: 700, marginTop: 2 }}>Pro Performance</div>
                        </div>
                    </div>
                </div>

                {/* Tab Switcher */}
                <div style={{ display: "flex", background: "rgba(255,255,255,0.05)", borderRadius: 12, padding: 4, marginBottom: 32 }}>
                    {["login", "register"].map(t => (
                        <button key={t} onClick={() => { setTab(t); setError("") }} style={{
                            flex: 1, padding: "10px", borderRadius: 9, border: "none", cursor: "pointer",
                            fontWeight: 700, fontSize: 13, 
                            background: tab === t ? "rgba(255,255,255,0.1)" : "transparent",
                            color: tab === t ? "#fff" : "rgba(255,255,255,0.4)",
                            transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                        }}>
                            {t === "login" ? "MASUK" : "DAFTAR"}
                        </button>
                    ))}
                </div>

                {tab === "login" ? (
                    <form onSubmit={handleLogin}>
                        <div style={{ marginBottom: 20 }}>
                            <label className="auth-label">Email Address</label>
                            <input className="auth-input" type="email" placeholder="example@gerakin.com"
                                value={email} onChange={e => setEmail(e.target.value)} required 
                                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}/>
                        </div>
                        
                        <div style={{ marginBottom: 24 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                                <label className="auth-label" style={{ marginBottom: 0 }}>Password</label>
                                <span style={{ fontSize: 11, color: "var(--accent)", cursor: "pointer", fontWeight: 600 }}>Lupa?</span>
                            </div>
                            <input className="auth-input" type="password" placeholder="••••••••"
                                value={password} onChange={e => setPw(e.target.value)} required 
                                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}/>
                        </div>

                        {error && (
                            <div style={{ 
                                padding: "12px", 
                                background: "rgba(239, 68, 68, 0.1)", 
                                border: "1px solid rgba(239, 68, 68, 0.2)", 
                                borderRadius: 8, 
                                color: "#FCA5A5", 
                                fontSize: 12, 
                                marginBottom: 20,
                                textAlign: "center"
                            }}>
                                {error}
                            </div>
                        )}

                        <button type="submit" disabled={loading} className="btn btn-accent btn-full" style={{ padding: "14px", borderRadius: 10, fontSize: 14 }}>
                            {loading ? "AUTHENTICATING..." : "SIGN IN TO DASHBOARD"}
                        </button>

                        {/* Demo Accounts Section */}
                        <div style={{ 
                            marginTop: 32, 
                            padding: "20px", 
                            background: "linear-gradient(135deg, rgba(212,255,0,0.05) 0%, rgba(212,255,0,0.01) 100%)", 
                            borderRadius: 14, 
                            border: "1px solid rgba(212,255,0,0.15)",
                            position: "relative",
                            overflow: "hidden"
                        }}>
                            <div style={{ position: "absolute", top: 0, right: 0, padding: "4px 8px", background: "var(--accent)", color: "#000", fontSize: 9, fontWeight: 900, borderRadius: "0 0 0 8px" }}>DEMO ACCESS</div>
                            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, fontWeight: 700, marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>Try the experience:</div>
                            
                            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                <div onClick={() => { setEmail("rizky@gerakin.com"); setPw("rizky123") }} style={{ cursor: "pointer", transition: "all 0.2s" }} className="demo-item">
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>👤 User Demo</div>
                                        <div style={{ fontSize: 10, background: "rgba(255,255,255,0.1)", padding: "2px 6px", borderRadius: 4, color: "var(--accent)" }}>Client</div>
                                    </div>
                                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>Email: rizky@gerakin.com</div>
                                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>Pass: rizky123</div>
                                </div>
                                
                                <div style={{ height: 1, background: "rgba(255,255,255,0.05)" }}></div>

                                <div onClick={() => { setEmail("admin@gerakin.com"); setPw("admin123") }} style={{ cursor: "pointer", transition: "all 0.2s" }} className="demo-item">
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>🛡️ Admin Access</div>
                                        <div style={{ fontSize: 10, background: "rgba(255,255,255,0.1)", padding: "2px 6px", borderRadius: 4, color: "var(--accent)" }}>Staff</div>
                                    </div>
                                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>Email: admin@gerakin.com</div>
                                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>Pass: admin123</div>
                                </div>
                            </div>
                        </div>
                    </form>
                ) : (
                    <form onSubmit={handleRegister}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                            <div>
                                <label className="auth-label">Full Name</label>
                                <input className="auth-input" type="text" placeholder="John Doe"
                                    value={name} onChange={e => setName(e.target.value)} required />
                            </div>
                            <div>
                                <label className="auth-label">Email</label>
                                <input className="auth-input" type="email" placeholder="john@email.com"
                                    value={email} onChange={e => setEmail(e.target.value)} required />
                            </div>
                        </div>
                        
                        <div style={{ marginBottom: 16 }}>
                            <label className="auth-label">Password</label>
                            <input className="auth-input" type="password" placeholder="Min. 6 chars"
                                value={password} onChange={e => setPw(e.target.value)} required />
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
                            <div>
                                <label className="auth-label">Fitness Goal</label>
                                <select className="auth-input" value={goal} onChange={e => setGoal(e.target.value)} style={{ cursor: "pointer" }}>
                                    <option value="muscle_gain">Muscle Gain</option>
                                    <option value="weight_loss">Weight Loss</option>
                                    <option value="endurance">Endurance</option>
                                    <option value="flexibility">Flexibility</option>
                                </select>
                            </div>
                            <div>
                                <label className="auth-label">Level</label>
                                <select className="auth-input" value={level} onChange={e => setLevel(e.target.value)} style={{ cursor: "pointer" }}>
                                    <option value="beginner">Beginner</option>
                                    <option value="intermediate">Intermediate</option>
                                    <option value="advanced">Advanced</option>
                                </select>
                            </div>
                        </div>

                        {error && <div style={{ color: "#FCA5A5", fontSize: 12, marginBottom: 12, textAlign: "center" }}>{error}</div>}
                        <button type="submit" disabled={loading} className="btn btn-accent btn-full" style={{ padding: "14px", borderRadius: 10 }}>
                            {loading ? "CREATING ACCOUNT..." : "START YOUR JOURNEY"}
                        </button>
                    </form>
                )}
            </div>
            
            <style dangerouslySetInnerHTML={{ __html: `
                .demo-item:hover {
                    transform: translateX(4px);
                }
                .demo-item:hover div {
                    color: var(--accent);
                }
            `}} />
        </div>
    )
}
