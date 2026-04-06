import { useState } from "react"

const s = {
  card:{ background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,padding:14,marginBottom:10 },
  title:{ fontWeight:500,fontSize:14,marginBottom:10,color:"#111" },
  muted:{ fontSize:12,color:"#6b7280" },
  badge:{ display:"inline-flex",alignItems:"center",fontSize:11,padding:"2px 8px",borderRadius:12,fontWeight:500 },
  bar:{ height:5,background:"#e5e7eb",borderRadius:3,overflow:"hidden",marginTop:5 },
  metric:{ background:"#f3f4f6",borderRadius:10,padding:12 },
}

const RIWAYAT = [
  { name:"Andika Nugroho", init:"AN", bg:"#E1F5EE", col:"#085041", date:"Sel 8 Apr", time:"07:00", status:"upcoming" },
  { name:"Andika Nugroho", init:"AN", bg:"#E1F5EE", col:"#085041", date:"Rab 2 Apr", time:"07:00", status:"completed", rating:4.9 },
  { name:"Budi Santoso",   init:"BS", bg:"#E6F1FB", col:"#0C447C", date:"Jum 28 Mar",time:"08:00", status:"completed", rating:4.8 },
  { name:"Budi Santoso",   init:"BS", bg:"#FCEBEB", col:"#791F1F", date:"Sen 25 Mar",time:"09:00", status:"cancelled" },
  { name:"Citra Dewi",     init:"CD", bg:"#FAEEDA", col:"#633806", date:"Sel 18 Mar",time:"07:00", status:"completed", rating:5.0 },
]

const STATUS_STYLE = {
  upcoming:  { bg:"#FAEEDA", col:"#633806", label:"Upcoming" },
  confirmed: { bg:"#E6F1FB", col:"#0C447C", label:"Confirmed" },
  completed: { bg:"#E1F5EE", col:"#085041", label:"Selesai" },
  cancelled: { bg:"#FCEBEB", col:"#791F1F", label:"Dibatalkan" },
}

export default function Dashboard() {
  const [tab, setTab] = useState("semua")
  const filtered = tab==="semua" ? RIWAYAT : RIWAYAT.filter(r=>r.status===tab)

  return (
    <div>
      <div style={{fontSize:18,fontWeight:500,color:"#111",marginBottom:14}}>Dashboard saya</div>

      {/* Metrics */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:12}}>
        {[{l:"Total sesi",v:12},{l:"Kalori",v:"4.2k"},{l:"Konsistensi",v:"83%"}].map(m=>(
          <div key={m.l} style={s.metric}>
            <div style={{fontSize:11,color:"#6b7280",marginBottom:3}}>{m.l}</div>
            <div style={{fontSize:18,fontWeight:500,color:"#111"}}>{m.v}</div>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div style={s.card}>
        <div style={s.title}>Progress goal: Muscle Gain</div>
        {[
          {l:"Berat badan",v:"68 / 72 kg",pct:72,color:"#1D9E75"},
          {l:"Sesi/minggu", v:"2 / 3",    pct:67,color:"#185FA5"},
        ].map(p=>(
          <div key={p.l} style={{marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
              <span style={s.muted}>{p.l}</span>
              <span style={{fontSize:12,fontWeight:500,color:"#111"}}>{p.v}</span>
            </div>
            <div style={s.bar}><div style={{height:"100%",borderRadius:3,background:p.color,width:p.pct+"%"}}/></div>
          </div>
        ))}
      </div>

      {/* Kebiasaan */}
      <div style={s.card}>
        <div style={s.title}>Kebiasaan latihan</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          {[{l:"Jam favorit",v:"07:00"},{l:"Hari favorit",v:"Selasa"}].map(k=>(
            <div key={k.l} style={{background:"#f3f4f6",borderRadius:8,padding:10}}>
              <div style={{fontSize:11,color:"#6b7280",marginBottom:2}}>{k.l}</div>
              <div style={{fontSize:16,fontWeight:500,color:"#111"}}>{k.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Riwayat */}
      <div style={s.card}>
        <div style={s.title}>Riwayat booking</div>

        {/* Tab filter */}
        <div style={{display:"flex",gap:6,marginBottom:12,flexWrap:"wrap"}}>
          {["semua","upcoming","completed","cancelled"].map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{
              padding:"4px 10px",fontSize:11,borderRadius:20,cursor:"pointer",
              border: tab===t?"none":"1px solid #e5e7eb",
              background: tab===t?"#1D9E75":"transparent",
              color: tab===t?"#fff":"#6b7280",
              textTransform:"capitalize"
            }}>{t}</button>
          ))}
        </div>

        {filtered.map((r,i)=>{
          const st = STATUS_STYLE[r.status]
          return (
            <div key={i} style={{
              display:"flex",alignItems:"center",justifyContent:"space-between",
              padding:"10px 0",
              borderBottom: i<filtered.length-1?"1px solid #e5e7eb":"none"
            }}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:32,height:32,borderRadius:"50%",background:r.bg,color:r.col,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:500,flexShrink:0}}>{r.init}</div>
                <div>
                  <div style={{fontSize:12,fontWeight:500,color:"#111"}}>{r.name}</div>
                  <div style={s.muted}>{r.date} · {r.time}</div>
                </div>
              </div>
              <span style={{...s.badge,background:st.bg,color:st.col}}>
                {r.status==="completed" ? `★ ${r.rating}` : st.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}