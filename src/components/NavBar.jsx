import { Link, useLocation } from "react-router-dom"

const navItems = [
  { path: "/", label: "Beranda", icon: "🏠" },
  { path: "/booking", label: "Booking", icon: "📅" },
  { path: "/dashboard", label: "Dashboard", icon: "📊" },
  { path: "/trainers", label: "Trainer", icon: "👥" },
  { path: "/profil", label: "Profil", icon: "👤" },
]

export default function Navbar() {
  const { pathname } = useLocation()
  return (
    <>
      {/* Top bar */}
      <div className="bg-white border-b px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold">G</span>
          </div>
          <span className="font-medium text-base">GerakIn</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center
          justify-center text-xs font-medium text-emerald-800">RZ</div>
      </div>

      {/* Bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex z-10">
        {navItems.map(item => (
          <Link key={item.path} to={item.path}
            className={`flex-1 py-2 flex flex-col items-center gap-1 text-xs
              ${pathname===item.path ? "text-emerald-600" : "text-gray-400"}`}>
            <span className="text-lg leading-none">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </div>
    </>
  )
}