import { useState } from "react"
import { useNavigate } from "react-router-dom"

const s = {
  card:{ background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,padding:14,marginBottom:10 },
  muted:{ fontSize:12,color:"#6b7280" },
  badge:{ display:"inline-flex",fontSize:11,padding:"2px 8px",borderRadius:12,fontWeight:500 },
  btnPrimary:{ background:"#1D9E75",color:"#fff",border:"none",borderRadius:10,padding:"8px 0",fontSize:12,fontWeight:500,cursor:"pointer",width:"100%",marginTop:10 },
  chip:{ display:"inline-flex",fontSize:11,padding:"3px 8px",borderRadius:4,background:"#f3f4f6",color:"#6b7280",margin:2 },
}

const TRAINERS = [
  {
    id:1, name:"Andika Nugroho", init:"AN", bg:"#E1F5EE", col:"#085041",
    spec:["Strength","Bodybuilding","Powerlifting"],
    bio:"Spesialis muscle building dengan 5+ tahun pengalaman melatih atlet.",
    rating:4.9, reviews:87, price:150000,
    available:"Pagi tersedia", days:"Sen, Sel, Kam, Sab"
  },
  {
    id:2, name:"Budi Santoso", init:"BS", bg:"#E6F1FB", col:"#0C447C",
    spec:["CrossFit","Functional","HIIT","Cardio"],
    bio:"Certified CrossFit trainer, cocok untuk weight loss dan endurance.",
    rating:4.7, reviews:54, price:130000,
    available:"Pagi & Sore", days:"Sen–Jum"
  },
  {
    id:3, name:"Citra Dewi", init:"CD", bg:"#FAEEDA", col:"#633806",
    spec:["Yoga","Pilates","Flexibility","Stretching"],
    bio:"Instruktur bersertifikat RYT-200, spesialis fleksibilitas & mindfulness.",
    rating:4.8, reviews:112, price:120000,
    available:"Semua waktu", days:"Setiap hari"
  },
  {
    id:4, name:"Dimas Aryo", init:"DA", bg:"#FBEAF0", col:"#72243E",
    spec:["Cardio","Running","Cycling"],
    bio:"Mantan atlet lari nasional, fokus endurance dan cardio training.",
    rating:4.6, reviews:43, price:125000,
    available:"Sore & Malam", days:"Sel, Kam, Sab, Min"
  },
]

const FILTERS = ["Semua","Strength","Cardio","Yoga","CrossFit","HIIT"]

export default function Trainers() {
  const navigate   = useNavigate()
  const [filter, setFilter] = useState("Semua")
  const [search, setSearch] = useState("")

  const filtered = TRAINERS.filter(t => {
    const matchFilter = filter==="Semua" || t.spec.includes(filter)
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) ||
                        t.spec.some(s=>s.toLowerCase().includes(search.toLowerCase()))
    return matchFilter && matchSearch
  })

  return (
    <div>
      <div style={{fontSize:18,fontWeight:500,color:"#111",marginBottom:12}}>Semua trainer</div>

      {/* Search */}
      <input
        style={{width:"100%",padding:"9px 12px",fontSize:13,border:"1px solid #e5e7eb",borderRadius:10,marginBottom:10,outline:"none",boxSizing:"border-box"}}
        placeholder="Cari nama atau spesialisasi..."
        value={search} onChange={e=>setSearch(e.target.value)}
      />

      {/* Filter chips */}
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>
        {FILTERS.map(f=>(
          <button key={f} onClick={()=>setFilter(f)} style={{
            padding:"5px 12px",fontSize:12,borderRadius:20,cursor:"pointer",
            border: filter===f?"none":"1px solid #e5e7eb",
            background: filter===f?"#1D9E75":"transparent",
            color: filter===f?"#fff":"#6b7280"
          }}>{f}</button>
        ))}
      </div>

      {/* Trainer cards */}
      {filtered.length===0 && (
        <div style={{textAlign:"center",padding:"40px 0",color:"#9ca3af",fontSize:13}}>Trainer tidak ditemukan</div>
      )}
      {filtered.map(t=>(
        <div key={t.id} style={s.card}>
          <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
            <div style={{width:48,height:48,borderRadius:"50%",background:t.bg,color:t.col,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:500,flexShrink:0}}>{t.init}</div>
            <div style={{flex:1}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div style={{fontSize:14,fontWeight:500,color:"#111"}}>{t.name}</div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:12,fontWeight:500,color:"#111"}}>★ {t.rating}</div>
                  <div style={s.muted}>{t.reviews} ulasan</div>
                </div>
              </div>
              <div style={{...s.muted,margin:"4px 0"}}>{t.spec.join(" · ")}</div>
              <div style={{fontSize:12,color:"#6b7280",lineHeight:1.5,marginBottom:6}}>{t.bio}</div>
              <div style={{display:"flex",flexWrap:"wrap"}}>
                <span style={s.chip}>{t.available}</span>
                <span style={s.chip}>{t.days}</span>
                <span style={s.chip}>Rp {t.price.toLocaleString("id-ID")}/sesi</span>
              </div>
              <button style={s.btnPrimary} onClick={()=>navigate("/booking")}>Booking trainer ini</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}