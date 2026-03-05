"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import Image from "next/image"
import {
    LayoutDashboard, BarChart3, CreditCard,
    ScanLine, UserCircle, Search, Menu, X, LogOut
} from "lucide-react"
import { NotificationBell } from "@/components/notifications"

const navItems = [
    { id: "dashboard", label: "Dashboard Analytics", icon: LayoutDashboard, href: "/dashboard" },
    { id: "home", label: "Gestion & Data", icon: BarChart3, href: "/" },
    { id: "member-card", label: "Carte Membre", icon: CreditCard, href: "/member-card" },
    { id: "scanner", label: "Scanner QR", icon: ScanLine, href: "/scanner" },
    { id: "profile", label: "Profil Gamifié", icon: UserCircle, href: "/profile" },
]

export function DashboardLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter()
    const pathname = usePathname()
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    useEffect(() => {
        const isLoggedIn = localStorage.getItem("isLoggedIn")
        // if (!isLoggedIn) router.push("/login")
    }, [])

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn")
        localStorage.removeItem("userEmail")
        router.push("/login")
    }

    // Close sidebar on mobile when navigating
    useEffect(() => {
        setIsSidebarOpen(false)
    }, [pathname])

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-[#006400] selection:text-white flex overflow-hidden">

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Left Sidebar (Dark #0F172A) */}
            <aside className={`
                fixed lg:static inset-y-0 left-0 z-50
                w-64 bg-[#0F172A] border-r border-slate-800 flex flex-col
                transform transition-transform duration-300 ease-in-out
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                {/* Brand */}
                <div className="h-16 flex items-center px-6 border-b border-slate-800/50">
                    <div className="flex items-center gap-3">
                        <div className="relative w-8 h-8 rounded-md overflow-hidden bg-white">
                            <Image src="/raja-logo.png" alt="Raja Club Athletic" fill className="object-contain p-1" />
                        </div>
                        <span className="text-white font-semibold tracking-tight">Raja Club Athletic</span>
                    </div>
                    <button
                        className="ml-auto text-slate-400 hover:text-white lg:hidden"
                        onClick={() => setIsSidebarOpen(false)}
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 py-6 px-4 space-y-1">
                    <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Menu</p>
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => router.push(item.href)}
                            className={`
                                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                                ${pathname === item.href
                                    ? "bg-[#16A34A]/10 text-[#16A34A]"
                                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                                }
                            `}
                        >
                            <item.icon size={18} className={pathname === item.href ? "text-[#16A34A]" : "text-slate-400"} />
                            {item.label}
                        </button>
                    ))}
                </nav>

                {/* Bottom User Area */}
                <div className="p-4 border-t border-slate-800/50">
                    <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800/50 transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-full bg-slate-700 overflow-hidden">
                            <Image src="/placeholder-user.jpg" alt="User" width={32} height={32} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">Admin User</p>
                            <p className="text-xs text-slate-400 truncate">admin@rajaclub.ma</p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="p-2 text-slate-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-500/10"
                            title="Se déconnecter"
                        >
                            <LogOut size={18} />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden">

                {/* Top Navbar */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 z-10 shrink-0">
                    <div className="flex items-center gap-4">
                        <button
                            className="p-2 -ml-2 text-slate-500 hover:text-slate-900 lg:hidden"
                            onClick={() => setIsSidebarOpen(true)}
                        >
                            <Menu size={20} />
                        </button>

                        <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-slate-100 rounded-md border border-slate-200 focus-within:ring-2 focus-within:ring-[#16A34A]/20 focus-within:border-[#16A34A] transition-all w-64 lg:w-80">
                            <Search size={16} className="text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search members, activities..."
                                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-slate-400 text-slate-900"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <NotificationBell />
                    </div>
                </header>

                {/* Dashboard Scrollable Content */}
                <main className="flex-1 overflow-y-auto p-4 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    )
}
