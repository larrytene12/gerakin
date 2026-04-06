import { useNavigate } from "react-router-dom"

const s = {
  card:{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, padding:14, marginBottom:10 },
  title:{ fontWeight:500, fontSize:14, marginBottom:10, color:"#111" },
  muted:{ fontSize:12, color:"#6b7280" },
  badge:{ display:"inline-flex", alignItems:"center", fontSize:11, padding:"2px 8px", borderRadius:12, fontWeight:500 },
  metric:{ background:"#f3f4f6", borderRadius:10, padding:12 },
  metricLabel:{ fontSize:11, color:"#6b7280", marginBottom:3 },
  metricVal:{ fontSize:20, fontWeight:500, color:"#111" },
  bar:{ height:5, background:"#e5e7eb", borderRadius:3, overflow:"hidden", marginTop:5 },
  btnPrimary:{ background:"#1D9E75", color:"#fff", border:"none", borderRadius:10, padding:"10px 0", fontSize:13, fontWeight:500, cursor:"pointer", width:"100%" },
  btnOutline:{ background:"transparent", color:"#111", border:"1px solid #e5e7eb", borderRadius:10, padding:"8px 12px", fontSize:11, cursor:"pointer" },
}

export default function Home() {
  const navigate = useNavigate()
  return (
    <div>
      {/* Header */}
      <div style={{marginBottom:14}}>
        <div style={{fontSize:18,fontWeight:500,color:"#111"}}>Halo, Rizky 👋</div>
        <div style={s.muted}>
          {new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}
        </div>
      </div>

      {/* Badges */}
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:12}}>
        <span style={{...s.badge,background:"#E1F5EE",color:"#085041"}}>Muscle Gain</span>
        <span style={{...s.badge,background:"#E6F1FB",color:"#0C447C"}}>Intermediate</span>
        <span style={{...s.badge,background:"#F1EFE8",color:"#444441"}}>Pagi favorit</span>
      </div>

      {/* Metrics */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:12}}>
        {[{l:"Total sesi",v:12},{l:"Bulan ini",v:4},{l:"Streak",v:"5h"}].map(m=>(
          <div key={m.l} style={s.metric}>
            <div style={s.metricLabel}>{m.l}</div>
            <div style={s.metricVal}>{m.v}</div>
          </div>
        ))}
      </div>

      {/* Next booking */}
      <div style={s.card}>
        <div style={s.title}>Booking berikutnya</div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{
            width:40,height:40,borderRadius:"50%",
            background:"#E1F5EE",color:"#085041",
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:12,fontWeight:500,flexShrink:0
          }}>AN</div>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:500,color:"#111"}}>Andika Nugroho</div>
            <div style={s.muted}>Strength · Selasa 8 Apr · 07:00</div>
            <span style={{...s.badge,background:"#FAEEDA",color:"#633806",marginTop:4}}>2 hari lagi</span>
          </div>
          <button style={s.btnOutline} onClick={()=>navigate("/booking")}>Detail</button>
        </div>
      </div>

      {/* Rekomendasi AI */}
      <div style={s.card}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <div style={s.title} >Rekomendasi untukmu</div>
          <span style={s.muted}>AI-powered</span>
        </div>
        <div style={{background:"#E1F5EE",borderRadius:8,padding:"10px 12px",display:"flex",gap:8,marginBottom:12}}>
          <div style={{
            width:24,height:24,borderRadius:"50%",background:"#1D9E75",
            display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          </div>
          <div>
            <div style={{fontSize:12,fontWeight:500,color:"#085041"}}>Sesi Strength pagi cocok untukmu</div>
            <div style={{fontSize:11,color:"#0F6E56",marginTop:2}}>Aktif jam 07:00–09:00 · 3x/minggu ideal</div>
          </div>
        </div>
        <button style={s.btnPrimary} onClick={()=>navigate("/booking")}>Booking sekarang</button>
      </div>

      {/* Progress */}
      <div style={s.card}>
        <div style={s.title}>Progress minggu ini</div>
        {[
          {l:"Target sesi",v:"2/3",pct:67,color:"#1D9E75"},
          {l:"Berat badan",v:"68/72 kg",pct:72,color:"#185FA5"},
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
    </div>
  )
}