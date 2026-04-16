import { useState, useRef, useEffect } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "../../convex/_generated/api"

export default function Messages({ user }) {
    const [activeChat, setActiveChat] = useState(null)
    const [inputText, setInputText] = useState("")
    const scrollRef = useRef(null)

    const trainers = useQuery(api.trainers.getActiveTrainers) || []
    const currentUserId = user?._id || user?.id
    const messages = useQuery(api.chat.getMessages, (activeChat && currentUserId) ? {
        userId: currentUserId,
        otherId: activeChat._id
    } : "skip") || []

    const sendMessage = useMutation(api.chat.sendMessage)

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages])

    const handleSend = async (e) => {
        e.preventDefault()
        if (!inputText.trim() || !activeChat) return

        const text = inputText
        setInputText("")

        await sendMessage({
            senderId: currentUserId,
            receiverId: activeChat._id,
            text: text
        })
    }

    return (
        <div style={{ height: "calc(100vh - 160px)", display: "grid", gridTemplateColumns: "300px 1fr", gap: 0, background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 10px 40px rgba(0,0,0,0.05)", border: "1px solid var(--border)" }}>
            {/* Sidebar List */}
            <div style={{ borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column" }}>
                <div style={{ padding: "24px", borderBottom: "1px solid var(--border)", background: "#F8FAFC" }}>
                    <h2 style={{ fontSize: 16, fontWeight: 900 }}>KONSULTASI</h2>
                    <div style={{ fontSize: 10, color: "var(--muted)", fontWeight: 800, marginTop: 4 }}>PELATIH ELITE AKTIF</div>
                </div>
                <div style={{ flex: 1, overflowY: "auto" }}>
                    {trainers.length === 0 ? (
                        <div style={{ padding: 24, fontSize: 12, color: "var(--muted)", textAlign: "center" }}>Memuat pelatih...</div>
                    ) : trainers.map(t => (
                        <button
                            key={t._id}
                            onClick={() => setActiveChat(t)}
                            style={{
                                width: "100%", padding: "16px 20px", display: "flex", alignItems: "center", gap: 12,
                                background: activeChat?._id === t._id ? "#1B264F" : "transparent",
                                color: activeChat?._id === t._id ? "var(--accent)" : "var(--text)",
                                border: "none", borderBottom: "1px solid #F1F5F9", cursor: "pointer",
                                textAlign: "left", transition: "all 0.15s"
                            }}
                        >
                            <div style={{
                                width: 36, height: 36, borderRadius: "50%",
                                background: activeChat?._id === t._id ? "rgba(255,255,255,0.1)" : "#E2E8F0",
                                color: activeChat?._id === t._id ? "#fff" : "#1B264F",
                                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900
                            }}>
                                {t.name.split(" ").map(n => n[0]).join("")}
                            </div>
                            <div style={{ flex: 1, overflow: "hidden" }}>
                                <div style={{ fontSize: 13, fontWeight: 800, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.name}</div>
                                <div style={{ fontSize: 10, opacity: 0.6, fontWeight: 600 }}>{t.specialization[0]}</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            {activeChat ? (
                <div style={{ display: "flex", flexDirection: "column", background: "#F1F5F9", height: "100%" }}>
                    <div style={{ padding: "16px 24px", background: "#fff", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--success)" }} />
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 14, fontWeight: 900 }}>{activeChat.name}</div>
                            <div style={{ fontSize: 9, color: "var(--muted)", fontWeight: 800 }}>TERHUBUNG DENGAN PELATIH</div>
                        </div>
                    </div>

                    <div
                        ref={scrollRef}
                        style={{ flex: 1, padding: "24px", overflowY: "auto", display: "flex", flexDirection: "column", gap: 12 }}
                    >
                        {messages.length === 0 && (
                            <div style={{ textAlign: "center", marginTop: 60, color: "var(--muted)" }}>
                                <div style={{ fontSize: 32, marginBottom: 12 }}>💬</div>
                                <div style={{ fontWeight: 800, color: "var(--text)" }}>Mulai Konsultasi</div>
                                <div style={{ fontSize: 11 }}>Tanyakan apa pun mengenai program Anda.</div>
                            </div>
                        )}
                        {messages.map((m, idx) => {
                            const isMe = m.senderId === (user?._id || user?.id)
                            return (
                                <div key={idx} style={{
                                    alignSelf: isMe ? "flex-end" : "flex-start",
                                    maxWidth: "80%",
                                    background: isMe ? "#1B264F" : "#fff",
                                    color: isMe ? "#fff" : "var(--text)",
                                    padding: "12px 16px",
                                    borderRadius: isMe ? "14px 14px 2px 14px" : "14px 14px 14px 2px",
                                    boxShadow: "0 2px 10px rgba(0,0,0,0.03)",
                                    fontSize: 13,
                                    fontWeight: 600,
                                    lineHeight: 1.5
                                }}>
                                    {m.text}
                                </div>
                            )
                        })}
                    </div>

                    <form onSubmit={handleSend} style={{ padding: "20px", background: "#fff", borderTop: "1px solid var(--border)", display: "flex", gap: 12 }}>
                        <input
                            value={inputText}
                            onChange={e => setInputText(e.target.value)}
                            placeholder="Tulis pesan untuk pelatih..."
                            style={{ flex: 1, padding: "12px 16px", borderRadius: 10, border: "1px solid var(--border)", background: "#F8FAFC", outline: "none", fontWeight: 600, fontSize: 13 }}
                        />
                        <button
                            type="submit"
                            style={{
                                padding: "0 20px", background: "#1B264F", color: "var(--accent)",
                                border: "none", borderRadius: 10, fontWeight: 900, fontSize: 11, cursor: "pointer"
                            }}
                        >
                            KIRIM
                        </button>
                    </form>
                </div>
            ) : (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", color: "var(--muted)", background: "#F8FAFC" }}>
                    <div style={{ fontSize: 48, marginBottom: 20 }}>📨</div>
                    <h3 style={{ fontSize: 18, fontWeight: 900, color: "var(--text)" }}>Konsultasi Elite</h3>
                    <p style={{ maxWidth: 260, textAlign: "center", fontSize: 12, marginTop: 4 }}>Pilih salah satu pelatih di samping untuk memulai chat.</p>
                </div>
            )}
        </div>
    )
}
