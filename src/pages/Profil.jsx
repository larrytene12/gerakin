import { useState } from "react"

const s = {
  card:{ background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,padding:14,marginBottom:10 },
  title:{ fontWeight:500,fontSize:14,marginBottom:10,color:"#111" },
  muted:{ fontSize:12,color:"#6b7280" },
  input:{ width:"100%",padding:"9px 12px",fontSize:13,border:"1px solid #e5e7eb",borderRadius:10,marginBottom:8,outline:"none",boxSizing:"border-box" },
  select:{ width:"100%",padding:"9px 12px",fontSize:13,border:"1px solid #e5e7eb",borderRadius:10,marginBottom:8,outline:"none",background:"#fff",boxSizing:"border-box" },
  btnPrimary:{ background:"#1D9E75",color:"#fff",border:"none",borderRadius:10,padding:"10px 0",fontSize:13,fontWeight:500,cursor:"pointer",width:"100%" },
  btnOutline:{ background:"transparent",color:"#111",border:"1px solid #e5e7eb",borderRadius:10,padding:"10px 0",fontSize:13,cursor:"pointer",width:"100%" },
  metric:{ background:"#f3f4f6",borderRadius:10,padding:12,textAlign:"center" },
}

export default function Profil() {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name:"Rizky Pratama",
    email:"rizky@email.com",
    phone:"+62 812-3456-7890",
    fitnessGoal:"muscle_gain",
    fitnessLevel:"intermediate",
    preferredTime:"morning",
  })

  const set = (k,v) => setForm(f=>({...f,[k]:v}))

  const GOAL_LABELS   = { weight_loss:"Weight Loss", muscle_gain:"Muscle Gain", endurance:"Endurance", flexibility:"Flexibility" }
  const LEVEL_LABELS  = { beginner:"Beginner", intermediate:"Intermediate", advanced:"Advanced" }
  const TIME_LABELS   = { morning:"Pagi (06:00–12:00)", afternoon:"Siang (12:00–17:00)", evening:"Sore/Malam (17:00–21:00)" }

  return (
    <div>
      {/* Avatar */}
      <div style={{textAlign:"center",padding:"16px 0 20px"}}>
        <div style={{
          width:64,height:64,borderRadius:"50%",background:"#E1F5EE",
          color:"#085041",fontSize:20,fontWeight:500,
          display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 10px"
        }}>RZ</div>
        <div style={{fontSize:16,fontWeight:500,color:"#111"}}>{form.name}</div>
        <div style={s.muted}>{form.email}</div>
      </div>

      {/* Preferensi */}
      <div style={s.card}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div style={s.title}>Preferensi fitness</div>
          <button onClick={()=>setEditing(!editing)} style={{
            fontSize:12,color:"#1D9E75",background:"none",border:"none",cursor:"pointer",fontWeight:500
          }}>{editing?"Batal":"Edit"}</button>
        </div>

        {editing ? (
          <div>
            <label style={s.muted}>Nama</label>
            <input style={s.input} value={form.name} onChange={e=>set("name",e.target.value)}/>
            <label style={s.muted}>No. HP</label>
            <input style={s.input} value={form.phone} onChange={e=>set("phone",e.target.value)}/>
            <label style={s.muted}>Fitness goal</label>
            <select style={s.select} value={form.fitnessGoal} onChange={e=>set("fitnessGoal",e.target.value)}>
              {Object.entries(GOAL_LABELS).map(([k,v])=><option key={k} value={k}>{v}</option>)}
            </select>
            <label style={s.muted}>Level</label>
            <select style={s.select} value={form.fitnessLevel} onChange={e=>set("fitnessLevel",e.target.value)}>
              {Object.entries(LEVEL_LABELS).map(([k,v])=><option key={k} value={k}>{v}</option>)}
            </select>
            <label style={s.muted}>Waktu favorit</label>
            <select style={s.select} value={form.preferredTime} onChange={e=>set("preferredTime",e.target.value)}>
              {Object.entries(TIME_LABELS).map(([k,v])=><option key={k} value={k}>{v}</option>)}
            </select>
            <button style={s.btnPrimary} onClick={()=>setEditing(false)}>Simpan perubahan</button>
          </div>
        ) : (
          <table style={{width:"100%",fontSize:13}}>
            <tbody>
              {[
                ["Goal",       GOAL_LABELS[form.fitnessGoal]],
                ["Level",      LEVEL_LABELS[form.fitnessLevel]],
                ["Waktu",      TIME_LABELS[form.preferredTime]],
                ["No. HP",     form.phone],
              ].map(([label,val])=>(
                <tr key={label}>
                  <td style={{color:"#6b7280",padding:"5px 0"}}>{label}</td>
                  <td style={{textAlign:"right",color:"#111"}}>{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Statistik */}
      <div style={s.card}>
        <div style={s.title}>Statistik saya</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
          {[{l:"Total sesi",v:12},{l:"Trainer",v:2},{l:"Rating avg",v:"4.9"}].map(m=>(
            <div key={m.l} style={s.metric}>
              <div style={{fontSize:11,color:"#6b7280",marginBottom:3}}>{m.l}</div>
              <div style={{fontSize:18,fontWeight:500,color:"#111"}}>{m.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Logout */}
      <button style={{...s.btnOutline,color:"#dc2626",borderColor:"#fecaca"}}>
        Keluar dari akun
      </button>
    </div>
  )
}