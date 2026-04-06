import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from "react-router-dom"
import Home from "./pages/Home"
import Booking from "./pages/Booking"
import Dashboard from "./pages/Dashboard"
import Trainers from "./pages/Trainers"
import Profil from "./pages/Profil"

function TopNav() {
  return (
    <div style={{
      position:"fixed",top:0,left:0,right:0,
      background:"#fff",borderBottom:"1px solid #e5e7eb",
      padding:"12px 16px",display:"flex",
      alignItems:"center",justifyContent:"space-between",zIndex:50
    }}>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <div style={{
          width:30,height:30,background:"#1D9E75",
          borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/>
          </svg>
        </div>
        <span style={{fontWeight:500,fontSize:16}}>GerakIn</span>
      </div>
      <div style={{
        width:32,height:32,borderRadius:"50%",
        background:"#E1F5EE",display:"flex",
        alignItems:"center",justifyContent:"center",
        fontSize:11,fontWeight:500,color:"#085041"
      }}>RZ</div>
    </div>
  )
}

function BottomNav() {
  const { pathname } = useLocation()
  const items = [
    { path:"/", label:"Beranda", icon:
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
    },
    { path:"/booking", label:"Booking", icon:
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>
    },
    { path:"/dashboard", label:"Dashboard", icon:
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>
    },
    { path:"/trainers", label:"Trainer", icon:
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
    },
    { path:"/profil", label:"Profil", icon:
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
    },
  ]
  return (
    <div style={{
      position:"fixed",bottom:0,left:0,right:0,
      background:"#fff",borderTop:"1px solid #e5e7eb",
      display:"flex",zIndex:50
    }}>
      {items.map(item => (
        <Link key={item.path} to={item.path} style={{
          flex:1,padding:"8px 4px",
          display:"flex",flexDirection:"column",
          alignItems:"center",gap:3,
          fontSize:10,textDecoration:"none",
          color: pathname===item.path ? "#1D9E75" : "#9ca3af"
        }}>
          {item.icon}
          {item.label}
        </Link>
      ))}
    </div>
  )
}

function Layout() {
  return (
    <div style={{paddingTop:56,paddingBottom:70,minHeight:"100vh",background:"#f9fafb"}}>
      <TopNav />
      <div style={{maxWidth:480,margin:"0 auto",padding:16}}>
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/booking"   element={<Booking />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/trainers"  element={<Trainers />} />
          <Route path="/profil"    element={<Profil />} />
          <Route path="*"          element={<Navigate to="/" />} />
        </Routes>
      </div>
      <BottomNav />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}