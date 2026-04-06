import { useState } from "react"
import { useNavigate } from "react-router-dom"

const s = {
  card:{ background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,padding:14,marginBottom:10 },
  title:{ fontWeight:500,fontSize:14,marginBottom:10,color:"#111" },
  muted:{ fontSize:12,color:"#6b7280" },
  badge:{ display:"inline-flex",alignItems:"center",fontSize:11,padding:"2px 8px",borderRadius:12,fontWeight:500 },
  btnPrimary:{ background:"#1D9E75",color:"#fff",border:"none",borderRadius:10,padding:"10px 0",fontSize:13,fontWeight:500,cursor:"pointer",width:"100%" },
  btnOutline:{ background:"transparent",color:"#111",border:"1px solid #e5e7eb",borderRadius:10,padding:"10px 0",fontSize:13,cursor:"pointer",flex:1 },
  input:{ width:"100%",padding:"9px 12px",fontSize:13,border:"1px solid #e5e7eb",borderRadius:10,marginBottom:10,outline:"none",boxSizing:"border-box" },
}

const TRAINERS = [
  { id:1, name:"Andika Nugroho", init:"AN", bg:"#E1F5EE", col:"#085041", spec:"Strength · Bodybuilding · Powerlifting", rating:4.9, price:150000, match:98 },
  { id:2, name:"Budi Santoso",   init:"BS", bg:"#E6F1FB", col:"#0C447C", spec:"CrossFit · Functional · HIIT",          rating:4.7, price:130000, match:82 },
  { id:3, name:"Citra Dewi",     init:"CD", bg:"#FAEEDA", col:"#633806", spec:"Yoga · Pilates · Flexibility",          rating:4.8, price:120000, match:65 },
]

const SLOTS = ["06:00","07:00","08:00","09:00","10:00","11:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00"]
const TAKEN = ["06:00","10:00","15:00","18:00"]

export default function Booking() {
  const navigate = useNavigate()
  const [step, setStep]             = useState(1)
  const [trainer, setTrainer]       = useState(TRAINERS[0])
  const [date, setDate]             = useState("")
  const [slot, setSlot]             = useState("07:00")
  const [duration, setDuration]     = useState(60)
  const [notes, setNotes]           = useState("")

  const StepDots = () => (
    <div style={{display:"flex",gap:5,marginBottom:16}}>
      {[1,2,3].map(n=>(
        <div key={n} style={{
          height:4,flex: step===n ? 2 : 1,borderRadius:2,
          background: step>=n ? "#1D9E75" : "#e5e7eb",
          transition:"all .2s"
        }}/>
      ))}
    </div>
  )

  // Step 1: Pilih trainer
  if (step===1) return (
    <div>
      <StepDots/>
      <div style={s.title}>Pilih trainer</div>
      <div style={{background:"#E1F5EE",borderRadius:8,padding:"10px 12px",display:"flex",gap:8,marginBottom:12}}>
        <div style={{width:22,height:22,borderRadius:"50%",background:"#1D9E75",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="white"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </div>
        <div style={{fontSize:12,color:"#085041"}}>Diurutkan berdasarkan kecocokan goal <b>Muscle Gain</b></div>
      </div>

      {TRAINERS.map(t=>(
        <div key={t.id} onClick={()=>setTrainer(t)} style={{
          background:"#fff",borderRadius:12,padding:12,marginBottom:8,cursor:"pointer",
          border: trainer.id===t.id ? "2px solid #1D9E75" : "1px solid #e5e7eb",
          transition:"border-color .15s"
        }}>
          <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
            <div style={{width:40,height:40,borderRadius:"50%",background:t.bg,color:t.col,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:500,flexShrink:0}}>{t.init}</div>
            <div style={{flex:1}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div style={{fontSize:13,fontWeight:500,color:"#111"}}>{t.name}</div>
                <span style={{...s.badge,background:t.match>=90?"#E1F5EE":t.match>=80?"#E6F1FB":"#FAEEDA",color:t.match>=90?"#085041":t.match>=80?"#0C447C":"#633806"}}>{t.match}% cocok</span>
              </div>
              <div style={{...s.muted,margin:"3px 0"}}>{t.spec}</div>
              <div style={{display:"flex",alignItems:"center",gap:6}}>
                <span style={{color:"#EF9F27",fontSize:11}}>{"★".repeat(Math.floor(t.rating))}</span>
                <span style={s.muted}>{t.rating} · Rp {t.price.toLocaleString("id-ID")}/sesi</span>
              </div>
            </div>
          </div>
        </div>
      ))}
      <button style={s.btnPrimary} onClick={()=>setStep(2)}>Lanjut — Pilih jadwal</button>
    </div>
  )

  // Step 2: Pilih jadwal
  if (step===2) return (
    <div>
      <StepDots/>
      <div style={s.title}>Pilih tanggal & waktu</div>
      <input type="date" style={s.input} value={date} onChange={e=>setDate(e.target.value)}
        min={new Date().toISOString().split("T")[0]}/>

      <div style={{...s.muted,marginBottom:8}}>Waktu tersedia</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6,marginBottom:12}}>
        {SLOTS.map(sl=>{
          const taken = TAKEN.includes(sl)
          const sel   = slot===sl
          return (
            <button key={sl} onClick={()=>!taken&&setSlot(sl)} style={{
              padding:"7px 4px",textAlign:"center",fontSize:12,
              borderRadius:8,cursor:taken?"not-allowed":"pointer",
              border: sel?"2px solid #1D9E75":"1px solid #e5e7eb",
              background: sel?"#1D9E75":taken?"#f3f4f6":"#fff",
              color: sel?"#fff":taken?"#9ca3af":"#111",
              textDecoration: taken?"line-through":"none"
            }}>{sl}</button>
          )
        })}
      </div>

      <div style={{...s.muted,marginBottom:8}}>Durasi sesi</div>
      <div style={{display:"flex",gap:6,marginBottom:14}}>
        {[60,90,120].map(d=>(
          <button key={d} onClick={()=>setDuration(d)} style={{
            flex:1,padding:"8px 0",fontSize:12,borderRadius:8,cursor:"pointer",
            border: duration===d?"2px solid #1D9E75":"1px solid #e5e7eb",
            background: duration===d?"#1D9E75":"#fff",
            color: duration===d?"#fff":"#111"
          }}>{d} menit</button>
        ))}
      </div>

      <div style={{display:"flex",gap:8}}>
        <button style={s.btnOutline} onClick={()=>setStep(1)}>Kembali</button>
        <button style={{...s.btnPrimary,flex:2}} disabled={!date} onClick={()=>setStep(3)}>Konfirmasi</button>
      </div>
    </div>
  )

  // Step 3: Konfirmasi
  if (step===3) return (
    <div>
      <StepDots/>
      <div style={s.title}>Konfirmasi booking</div>
      <div style={s.card}>
        <div style={{display:"flex",alignItems:"center",gap:10,paddingBottom:10,borderBottom:"1px solid #e5e7eb",marginBottom:10}}>
          <div style={{width:38,height:38,borderRadius:"50%",background:trainer.bg,color:trainer.col,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:500}}>{trainer.init}</div>
          <div>
            <div style={{fontSize:13,fontWeight:500,color:"#111"}}>{trainer.name}</div>
            <div style={s.muted}>{trainer.spec.split(" · ")[0]} Training</div>
          </div>
        </div>
        <table style={{width:"100%",fontSize:12}}>
          <tbody>
            <tr><td style={{color:"#6b7280",padding:"4px 0"}}>Tanggal</td><td style={{textAlign:"right",fontWeight:500,color:"#111"}}>{date ? new Date(date).toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}) : "-"}</td></tr>
            <tr><td style={{color:"#6b7280",padding:"4px 0"}}>Waktu</td><td style={{textAlign:"right",fontWeight:500,color:"#111"}}>{slot} ({duration} menit)</td></tr>
            <tr><td style={{color:"#6b7280",padding:"4px 0"}}>Tipe</td><td style={{textAlign:"right"}}><span style={{...s.badge,background:"#E6F1FB",color:"#0C447C"}}>Personal</span></td></tr>
            <tr style={{borderTop:"1px solid #e5e7eb"}}>
              <td style={{fontWeight:500,color:"#111",paddingTop:8}}>Total</td>
              <td style={{textAlign:"right",fontWeight:500,fontSize:15,color:"#111",paddingTop:8}}>Rp {trainer.price.toLocaleString("id-ID")}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <textarea style={{...s.input,height:80,resize:"none",marginBottom:12}}
        placeholder="Catatan untuk trainer (opsional)..."
        value={notes} onChange={e=>setNotes(e.target.value)}/>
      <div style={{display:"flex",gap:8}}>
        <button style={s.btnOutline} onClick={()=>setStep(2)}>Kembali</button>
        <button style={{...s.btnPrimary,flex:2}} onClick={()=>setStep(4)}>Konfirmasi booking</button>
      </div>
    </div>
  )

  // Step 4: Sukses
  return (
    <div style={{textAlign:"center",padding:"40px 0"}}>
      <div style={{width:56,height:56,background:"#E1F5EE",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#1D9E75"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
      </div>
      <div style={{fontSize:18,fontWeight:500,color:"#111",marginBottom:6}}>Booking berhasil!</div>
      <div style={{fontSize:13,color:"#6b7280",marginBottom:24}}>{trainer.name} · {date} · {slot}</div>
      <button style={{...s.btnPrimary,width:"auto",padding:"10px 28px"}} onClick={()=>navigate("/dashboard")}>Lihat di dashboard</button>
    </div>
  )
}