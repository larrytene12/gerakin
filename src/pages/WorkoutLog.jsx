import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useMutation, useQuery } from "convex/react"
import { api } from "../../convex/_generated/api"

export default function WorkoutLog({ user }) {
    const { bookingId } = useParams()
    const navigate = useNavigate()

    const createWorkout = useMutation(api.workouts.createWorkout)

    const [exercises, setExercises] = useState([
        { name: "", sets: 3, reps: 10, weight: 0 }
    ])
    const [title, setTitle] = useState("Sesi Latihan Luar Biasa")
    const [intensity, setIntensity] = useState(5)
    const [loading, setLoading] = useState(false)

    const addExercise = () => {
        setExercises([...exercises, { name: "", sets: 3, reps: 10, weight: 0 }])
    }

    const updateExercise = (idx, field, val) => {
        const next = [...exercises]
        next[idx][field] = val
        setExercises(next)
    }

    const handleSave = async () => {
        const validExercises = exercises.filter(e => e.name.trim() !== "")
        if (validExercises.length === 0) {
            alert("Harap isi minimal 1 gerakan latihan!")
            return
        }

        setLoading(true)
        try {
            await createWorkout({
                userId: user?._id || user?.id,
                bookingId: bookingId,
                date: new Date().toISOString().split("T")[0],
                title,
                intensity: parseInt(intensity),
                duration: 90,
                exercises: validExercises
            })
            alert("Workout Log tersimpan! +50 Elite Points ditambahkan.")
            navigate("/dashboard")
        } catch (err) {
            alert("Gagal menyimpan log: " + err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{ maxWidth: 700, margin: "0 auto", paddingBottom: 100 }}>
            <div style={{ marginBottom: 40 }}>
                <h1 style={{ fontSize: 32, fontWeight: 900, letterSpacing: -1 }}>CATAT <span style={{ color: "var(--accent-blue)" }}>PROGRESS</span> ANDA</h1>
                <p style={{ color: "var(--muted)", fontWeight: 700, fontSize: 13, marginTop: 4 }}>DAPATKAN +50 ELITE POINTS DENGAN MENCATAT SETIAP LATIHAN</p>
            </div>

            <div className="card" style={{ padding: 32, marginBottom: 24 }}>
                <div style={{ marginBottom: 24 }}>
                    <label style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", display: "block", marginBottom: 8 }}>NAMA SESI</label>
                    <input
                        value={title} onChange={e => setTitle(e.target.value)}
                        className="input" style={{ fontSize: 20, fontWeight: 900, border: "none", borderBottom: "2px solid var(--border)", borderRadius: 0, paddingLeft: 0 }}
                    />
                </div>

                <div style={{ marginBottom: 32 }}>
                    <label style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", display: "block", marginBottom: 12 }}>INTENSITAS (1-10)</label>
                    <input type="range" min="1" max="10" value={intensity} onChange={e => setIntensity(e.target.value)} style={{ width: "100%", accentColor: "var(--primary)" }} />
                    <div style={{ textAlign: "center", fontSize: 24, fontWeight: 900, marginTop: 8 }}>{intensity}</div>
                </div>

                <div style={{ fontSize: 13, fontWeight: 900, marginBottom: 16, borderBottom: "1px solid var(--border)", paddingBottom: 12 }}>DAFTAR GERAKAN</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {exercises.map((ex, i) => (
                        <div key={i} style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: 8, alignItems: "center" }}>
                            <input
                                placeholder="Nama Gerakan" value={ex.name} onChange={e => updateExercise(i, "name", e.target.value)}
                                style={{ padding: 10, borderRadius: 8, border: "1px solid var(--border)", fontWeight: 700 }}
                            />
                            <div style={{ textAlign: "center" }}>
                                <div style={{ fontSize: 8, fontWeight: 800, color: "var(--muted)" }}>SET</div>
                                <input type="number" value={ex.sets} onChange={e => updateExercise(i, "sets", parseInt(e.target.value))} className="input" style={{ textAlign: "center" }} />
                            </div>
                            <div style={{ textAlign: "center" }}>
                                <div style={{ fontSize: 8, fontWeight: 800, color: "var(--muted)" }}>REP</div>
                                <input type="number" value={ex.reps} onChange={e => updateExercise(i, "reps", parseInt(e.target.value))} className="input" style={{ textAlign: "center" }} />
                            </div>
                            <div style={{ textAlign: "center" }}>
                                <div style={{ fontSize: 8, fontWeight: 800, color: "var(--muted)" }}>KG</div>
                                <input type="number" value={ex.weight} onChange={e => updateExercise(i, "weight", parseInt(e.target.value))} className="input" style={{ textAlign: "center" }} />
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    onClick={addExercise}
                    style={{
                        marginTop: 24, width: "100%", padding: 12, border: "2px dashed var(--border)",
                        background: "transparent", color: "var(--muted)", fontWeight: 800, borderRadius: 12, cursor: "pointer"
                    }}
                >
                    + TAMBAH GERAKAN LAGI
                </button>
            </div>

            <button
                disabled={loading}
                onClick={handleSave}
                style={{
                    width: "100%", padding: 18, background: "var(--primary)", color: "var(--accent)",
                    borderRadius: 16, border: "none", fontWeight: 900, fontSize: 16, cursor: "pointer",
                    boxShadow: "0 10px 30px rgba(27,38,79,0.2)"
                }}
            >
                {loading ? "MENYIMPAN..." : "SIMPAN LOG LATIHAN ELITE"}
            </button>
        </div>
    )
}
