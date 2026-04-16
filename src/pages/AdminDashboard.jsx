import { useQuery, useMutation } from "convex/react"
import { api } from "../../convex/_generated/api"

const STATUS_BADGE = {
    active: { bg: "#DCFCE7", color: "#166534", label: "AKTIF" },
    inactive: { bg: "#FEE2E2", color: "#991B1B", label: "TIDAK AKTIF" },
    confirmed: { bg: "#DBEAFE", color: "#1E40AF", label: "CONFIRMED" },
    completed: { bg: "#D1FAE5", color: "#065F46", label: "COMPLETED" },
    pending: { bg: "#FEF3C7", color: "#92400E", label: "PENDING" },
    cancelled: { bg: "#F3F4F6", color: "#374151", label: "CANCELLED" },
}

export default function AdminDashboard() {
    const users = useQuery(api.users.getAllUsers) || []
    const bookings = useQuery(api.booking.getAllBookings) || []
    const trainers = useQuery(api.trainers.getActiveTrainers) || []

    const updateStatus = useMutation(api.booking.updateBookingStatus)

    const totalRevenue = bookings.reduce((a, b) => a + (b.status !== "cancelled" ? b.price : 0), 0)

    const handleUpdateStatus = async (id, status) => {
        if (!confirm(`Ubah status booking menjadi ${status.toUpperCase()}?`)) return
        try {
            await updateStatus({ bookingId: id, status })
        } catch (err) {
            alert("Gagal update status: " + err.message)
        }
    }

    return (
        <div style={{ paddingBottom: 100 }}>
            {/* Admin Header */}
            <div style={{ marginBottom: 40, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                    <h1 style={{ fontSize: 40, fontWeight: 900, lineHeight: 1, letterSpacing: -1 }}>
                        COMMAND<br />
                        <span style={{ color: "var(--accent-blue)" }}>CENTER ADMIN</span>
                    </h1>
                    <div style={{ width: 60, height: 6, background: "var(--accent)", marginTop: 16, borderRadius: 3 }} />
                </div>
                <div style={{ textAlign: "right" }}>
                    <button 
                        onClick={() => window.location.href="/"}
                        style={{ border: "1px solid var(--border)", background: "#fff", padding: "8px 16px", borderRadius: 8, fontSize: 11, fontWeight: 800, cursor: "pointer", marginBottom: 12 }}
                    >KEMBALI KE BERANDA</button>
                    <div style={{ fontSize: 11, fontWeight: 800, color: "var(--muted)", letterSpacing: 1, marginBottom: 4 }}>TOTAL OMSET PLATFORM</div>
                    <div style={{ fontSize: 32, fontWeight: 900, color: "var(--primary)" }}>Rp {totalRevenue.toLocaleString("id-ID")}</div>
                </div>
            </div>

            {/* Metrics Dashboard */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginBottom: 40 }}>
                {[
                    { label: "TOTAL MEMBER", value: users.length.toString(), icon: "👥" },
                    { label: "TRAINER AKTIF", value: trainers.length.toString(), icon: "🏋️" },
                    { label: "SESI BERJALAN", value: bookings.filter(b => b.status === "confirmed").length.toString(), icon: "📊" },
                    { label: "AVG RATING", value: "4.8", icon: "⭐" },
                ].map(m => (
                    <div key={m.label} style={{
                        background: "#fff", padding: "24px", borderRadius: 16,
                        boxShadow: "0 4px 20px rgba(0,0,0,0.03)", border: "1px solid var(--border)"
                    }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                            <div style={{ fontSize: 10, fontWeight: 800, color: "var(--muted)", letterSpacing: 1 }}>{m.label}</div>
                            <span style={{ fontSize: 18 }}>{m.icon}</span>
                        </div>
                        <div style={{ fontSize: 28, fontWeight: 900, color: "var(--primary)" }}>{m.value}</div>
                    </div>
                ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 32 }}>
                {/* Bookings Full Management */}
                <div className="card" style={{ border: "none", padding: 32 }}>
                    <h3 style={{ fontSize: 20, fontWeight: 900, marginBottom: 24 }}>MANAJEMEN TRACKING BOOKING</h3>
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 800 }}>
                            <thead>
                                <tr style={{ textAlign: "left", borderBottom: "2px solid #F1F5F9" }}>
                                    <th style={{ padding: "16px", fontSize: 11, fontWeight: 800, color: "var(--muted)" }}>MEMBER / PELATIH</th>
                                    <th style={{ padding: "16px", fontSize: 11, fontWeight: 800, color: "var(--muted)" }}>JADWAL SESI</th>
                                    <th style={{ padding: "16px", fontSize: 11, fontWeight: 800, color: "var(--muted)" }}>STATUS</th>
                                    <th style={{ padding: "16px", fontSize: 11, fontWeight: 800, color: "var(--muted)" }}>HARGA</th>
                                    <th style={{ padding: "16px", fontSize: 11, fontWeight: 800, color: "var(--muted)" }}>AKSI CEPAT</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.map(b => (
                                    <tr key={b._id} style={{ borderBottom: "1px solid #F1F5F9" }}>
                                        <td style={{ padding: "16px" }}>
                                            <div style={{ fontWeight: 800, fontSize: 14 }}>{b.user?.name || "Member"}</div>
                                            <div style={{ fontSize: 11, color: "var(--muted)" }}>Pelatih: {b.trainer?.name || "-"}</div>
                                        </td>
                                        <td style={{ padding: "16px" }}>
                                            <div style={{ fontWeight: 700, fontSize: 13 }}>{b.date}</div>
                                            <div style={{ fontSize: 11, color: "var(--muted)" }}>Slot: {b.timeSlot}</div>
                                        </td>
                                        <td style={{ padding: "16px" }}>
                                            <span style={{
                                                fontSize: 9, fontWeight: 900,
                                                background: STATUS_BADGE[b.status]?.bg || "#E2E8F0",
                                                color: STATUS_BADGE[b.status]?.color || "#64748B",
                                                padding: "4px 8px", borderRadius: 4
                                            }}>
                                                {(STATUS_BADGE[b.status]?.label || b.status).toUpperCase()}
                                            </span>
                                        </td>
                                        <td style={{ padding: "16px", fontWeight: 800 }}>Rp {b.price.toLocaleString("id-ID")}</td>
                                        <td style={{ padding: "16px" }}>
                                            <div style={{ display: "flex", gap: 8 }}>
                                                {b.status === "pending" && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(b._id, "confirmed")}
                                                        style={{ background: "var(--primary)", color: "var(--accent)", border: "none", padding: "6px 12px", borderRadius: 6, fontSize: 10, fontWeight: 900, cursor: "pointer" }}
                                                    >CONFIRM</button>
                                                )}
                                                {b.status === "confirmed" && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(b._id, "completed")}
                                                        style={{ background: "var(--success)", color: "#fff", border: "none", padding: "6px 12px", borderRadius: 6, fontSize: 10, fontWeight: 900, cursor: "pointer" }}
                                                    >SET SELESAI</button>
                                                )}
                                                {b.status !== "cancelled" && b.status !== "completed" && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(b._id, "cancelled")}
                                                        style={{ background: "#FEE2E2", color: "#991B1B", border: "none", padding: "6px 12px", borderRadius: 6, fontSize: 10, fontWeight: 900, cursor: "pointer" }}
                                                    >CANCEL</button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Users Table Simple */}
                <div className="card" style={{ border: "none", padding: 32 }}>
                    <h3 style={{ fontSize: 20, fontWeight: 900, marginBottom: 24 }}>DATABASE MEMBER</h3>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
                        {users.map(u => (
                            <div key={u._id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px", background: "#F8FAFC", borderRadius: 12, border: "1px solid #F1F5F9" }}>
                                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--primary)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800 }}>
                                    {(u.name || "U").split(" ").filter(Boolean).map(n => n[0]).join("")}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: 14, fontWeight: 800 }}>{u.name}</div>
                                    <div style={{ fontSize: 11, color: "var(--muted)" }}>{u.points || 0} Elite Points · {(u.role || "user").toUpperCase()}</div>
                                </div>
                                {u.role === "admin" && <span style={{ fontSize: 16 }}>🛡️</span>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
