"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion"
import {
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    ResponsiveContainer
} from "recharts"
import {
    Flame, Target, Award, Clock, Zap, Trophy,
    Calendar, CreditCard, Users, Heart, Star, Lock,
    Shield, ChevronUp
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

// Radar chart data
const radarData = [
    { subject: "Assiduité", value: 92, fullMark: 100 },
    { subject: "Paiements", value: 88, fullMark: 100 },
    { subject: "Événements", value: 75, fullMark: 100 },
    { subject: "Loyauté", value: 95, fullMark: 100 },
    { subject: "Communauté", value: 82, fullMark: 100 },
]

// Achievements
const achievements = [
    { id: 1, name: "Payeur Ponctuel", desc: "12 paiements à temps", icon: CreditCard, unlocked: true, color: "from-emerald-500 to-emerald-400" },
    { id: 2, name: "Série 100 Jours", desc: "100 jours consécutifs", icon: Flame, unlocked: true, color: "from-orange-500 to-amber-400" },
    { id: 3, name: "Légende du Derby", desc: "Présent à tous les derbys", icon: Trophy, unlocked: true, color: "from-yellow-500 to-yellow-400" },
    { id: 4, name: "Esprit d'Équipe", desc: "50 activités de groupe", icon: Users, unlocked: true, color: "from-blue-500 to-blue-400" },
    { id: 5, name: "Supporter Fidèle", desc: "Membre depuis 2+ ans", icon: Heart, unlocked: true, color: "from-pink-500 to-rose-400" },
    { id: 6, name: "Étoile Montante", desc: "Top 10 engagement", icon: Star, unlocked: false, color: "from-purple-500 to-purple-400" },
    { id: 7, name: "MVP Saison", desc: "Meilleur membre", icon: Award, unlocked: false, color: "from-cyan-500 to-cyan-400" },
    { id: 8, name: "Mentor", desc: "Parrainez 5 membres", icon: Shield, unlocked: false, color: "from-indigo-500 to-indigo-400" },
]

// 3D Tilt Card Component
function TiltCard() {
    const cardRef = useRef<HTMLDivElement>(null)
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), { stiffness: 150, damping: 20 })
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 20 })
    const glareX = useTransform(mouseX, [-0.5, 0.5], [0, 100])
    const glareY = useTransform(mouseY, [-0.5, 0.5], [0, 100])

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!cardRef.current) return
        const rect = cardRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        mouseX.set(x)
        mouseY.set(y)
    }

    const handleMouseLeave = () => {
        mouseX.set(0)
        mouseY.set(0)
    }

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
                perspective: "1000px",
            }}
            className="relative w-full max-w-[340px] cursor-default"
        >
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#001a00] via-[#003300] to-[#004d00] border border-[#00A86B]/20 shadow-2xl shadow-[#00A86B]/10 p-6">
                {/* Holographic shine overlay */}
                <motion.div
                    className="absolute inset-0 pointer-events-none opacity-20"
                    style={{
                        background: useTransform(
                            [glareX, glareY],
                            ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(0,168,107,0.4) 0%, transparent 60%)`
                        ),
                    }}
                />

                {/* Overall Score */}
                <div className="absolute top-4 left-4 z-10">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5, type: "spring" }}
                        className="w-14 h-14 rounded-xl bg-[#00A86B]/20 backdrop-blur-sm border border-[#00A86B]/30 flex items-center justify-center"
                    >
                        <span className="text-2xl font-black text-[#00A86B]">88</span>
                    </motion.div>
                    <p className="text-[9px] text-white/40 text-center mt-1 font-semibold tracking-wider">SCORE</p>
                </div>

                {/* Position badge */}
                <div className="absolute top-4 right-4 z-10">
                    <div className="px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/30">
                        <span className="text-[10px] font-bold text-amber-400">ÉLITE</span>
                    </div>
                </div>

                {/* Member Info */}
                <div className="relative flex flex-col items-center pt-8 pb-4">
                    {/* Glowing photo ring */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="relative mb-4"
                    >
                        <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-[#00A86B] to-[#006400] opacity-50 blur-md animate-pulse" />
                        <div className="relative w-24 h-24 rounded-full overflow-hidden border-3 border-[#00A86B] shadow-lg shadow-[#00A86B]/30">
                            <Image src="/placeholder-user.jpg" alt="Member" fill className="object-cover" />
                        </div>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl font-bold text-white tracking-tight"
                    >
                        Zakaria El Mansouri
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.45 }}
                        className="text-xs text-[#00A86B] font-semibold mt-1"
                    >
                        Supporter Élite
                    </motion.p>
                </div>

                {/* XP Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                    className="mt-2"
                >
                    <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-1.5">
                            <ChevronUp size={14} className="text-[#00A86B]" />
                            <span className="text-xs font-bold text-white">Niveau 12</span>
                        </div>
                        <span className="text-[10px] text-white/40 font-mono">450 / 500 XP</span>
                    </div>
                    <div className="h-2.5 bg-white/5 rounded-full overflow-hidden backdrop-blur-sm">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "90%" }}
                            transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full bg-gradient-to-r from-[#006400] to-[#00A86B] rounded-full relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" style={{
                                backgroundSize: "200% 100%",
                                animation: "shimmer 2s infinite"
                            }} />
                        </motion.div>
                    </div>
                    <p className="text-[10px] text-white/30 mt-1 text-center">50 XP pour le niveau suivant</p>
                </motion.div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-2 mt-4">
                    {[
                        { label: "Matchs", value: "47", icon: Target },
                        { label: "Jours", value: "365", icon: Calendar },
                        { label: "Badges", value: "5/8", icon: Award },
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6 + i * 0.1 }}
                            className="text-center p-2 rounded-lg bg-white/5"
                        >
                            <stat.icon size={14} className="text-[#00A86B] mx-auto mb-1" />
                            <p className="text-sm font-bold text-white">{stat.value}</p>
                            <p className="text-[9px] text-white/40">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    )
}

export default function ProfilePage() {
    const router = useRouter()

    useEffect(() => {
        const isLoggedIn = localStorage.getItem("isLoggedIn")
        if (!isLoggedIn) router.push("/login")
    }, [router])

    return (
        <DashboardLayout>
            <div className="min-h-[calc(100vh-8rem)] rounded-2xl shadow-sm border border-slate-200 bg-zinc-950 text-white p-4 md:p-8 relative overflow-hidden">
                {/* Background effects */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00A86B]/5 rounded-full blur-[200px]" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#006400]/8 rounded-full blur-[150px]" />

                {/* Main Layout */}
                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        {/* Left: Player Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex items-center justify-center"
                        >
                            <TiltCard />
                        </motion.div>

                        {/* Right: Radar Chart */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-zinc-900/50 backdrop-blur-sm rounded-2xl border border-white/5 p-6"
                        >
                            <h3 className="text-base font-semibold text-white flex items-center gap-2 mb-4">
                                <Zap size={18} className="text-[#00A86B]" />
                                Engagement du Membre
                            </h3>
                            <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.6, duration: 0.8 }}
                            >
                                <ResponsiveContainer width="100%" height={300}>
                                    <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
                                        <PolarGrid stroke="rgba(255,255,255,0.05)" />
                                        <PolarAngleAxis
                                            dataKey="subject"
                                            tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                                        />
                                        <PolarRadiusAxis
                                            angle={90}
                                            domain={[0, 100]}
                                            tick={false}
                                            axisLine={false}
                                        />
                                        <Radar
                                            dataKey="value"
                                            stroke="#00A86B"
                                            strokeWidth={2}
                                            fill="#00A86B"
                                            fillOpacity={0.15}
                                        />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </motion.div>

                            {/* Stats breakdown */}
                            <div className="grid grid-cols-5 gap-2 mt-2">
                                {radarData.map((item, i) => (
                                    <motion.div
                                        key={item.subject}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.8 + i * 0.05 }}
                                        className="text-center"
                                    >
                                        <p className="text-lg font-bold text-[#00A86B]">{item.value}</p>
                                        <p className="text-[9px] text-white/40 leading-tight">{item.subject}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Achievements Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="bg-zinc-900/50 backdrop-blur-sm rounded-2xl border border-white/5 p-6"
                    >
                        <h3 className="text-base font-semibold text-white flex items-center gap-2 mb-6">
                            <Award size={18} className="text-[#00A86B]" />
                            Badges & Réalisations
                            <span className="ml-auto text-xs text-white/40 font-normal">
                                {achievements.filter((a) => a.unlocked).length}/{achievements.length} débloqués
                            </span>
                        </h3>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {achievements.map((badge, index) => (
                                <motion.div
                                    key={badge.id}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.7 + index * 0.08 }}
                                    className={`relative group rounded-xl p-4 border transition-all duration-300 ${badge.unlocked
                                        ? "bg-white/5 border-white/10 hover:border-[#00A86B]/30 hover:bg-[#00A86B]/5 cursor-default"
                                        : "bg-white/[0.02] border-white/5 opacity-50 grayscale cursor-not-allowed"
                                        }`}
                                >
                                    {/* Pulse animation for unlocked */}
                                    {badge.unlocked && (
                                        <div className="absolute inset-0 rounded-xl overflow-hidden">
                                            <motion.div
                                                className="absolute inset-0 bg-[#00A86B]/5"
                                                animate={{ opacity: [0, 0.5, 0] }}
                                                transition={{ duration: 3, repeat: Infinity, delay: index * 0.3 }}
                                            />
                                        </div>
                                    )}

                                    <div className="relative z-10">
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${badge.unlocked
                                            ? `bg-gradient-to-br ${badge.color}`
                                            : "bg-zinc-800"
                                            }`}>
                                            {badge.unlocked ? (
                                                <badge.icon size={18} className="text-white" />
                                            ) : (
                                                <Lock size={16} className="text-white/30" />
                                            )}
                                        </div>
                                        <h4 className="text-sm font-semibold text-white">{badge.name}</h4>
                                        <p className="text-[10px] text-white/40 mt-0.5">{badge.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Shimmer animation keyframes */}
                <style jsx global>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
            </div>
        </DashboardLayout>
    )
}
