"use client"

import { usePathname, useRouter } from "next/navigation"
import Image from "next/image"
import { motion } from "framer-motion"
import {
    LayoutDashboard, BarChart3, CreditCard as CardIcon,
    ScanLine, UserCircle, LogOut
} from "lucide-react"

const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { id: "home", label: "Gestion", icon: BarChart3, href: "/" },
    { id: "member-card", label: "Carte Membre", icon: CardIcon, href: "/member-card" },
    { id: "scanner", label: "Scanner QR", icon: ScanLine, href: "/scanner" },
    { id: "profile", label: "Profil", icon: UserCircle, href: "/profile" },
]

export function Sidebar() {
    const router = useRouter()
    const pathname = usePathname()

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn")
        localStorage.removeItem("userEmail")
        router.push("/login")
    }

    return (
        <aside className="fixed left-0 top-0 bottom-0 w-64 bg-zinc-900/80 backdrop-blur-xl border-r border-white/5 z-50 flex flex-col">
            {/* Brand */}
            <div className="p-6 border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10">
                        <Image src="/raja-logo.png" alt="Raja" fill className="object-contain" />
                    </div>
                    <div>
                        <h1 className="text-sm font-bold text-white">Raja Club Athletic</h1>
                        <p className="text-[10px] text-white/40 font-medium">Smart Management</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname === item.href
                    return (
                        <button
                            key={item.id}
                            onClick={() => router.push(item.href)}
                            className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                    ? "text-[#00A86B]"
                                    : "text-white/50 hover:text-white/80 hover:bg-white/5"
                                }`}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="active-nav"
                                    className="absolute inset-0 bg-[#00A86B]/15 rounded-lg"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <Icon size={18} className="relative z-10" />
                            <span className="relative z-10">{item.label}</span>
                        </button>
                    )
                })}
            </nav>

            {/* Logout */}
            <div className="p-4 border-t border-white/5">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/50 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200"
                >
                    <LogOut size={18} />
                    Déconnexion
                </button>
            </div>
        </aside>
    )
}
