"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { QRCodeSVG } from "qrcode.react"
import {
    Download, ScanLine, Shield, Star, Crown,
    RotateCcw, User
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

interface MemberInfo {
    id: string
    name: string
    memberId: string
    type: "VIP" | "Standard" | "Supporter"
    since: string
    photoUrl: string
}

const memberData: MemberInfo = {
    id: "1",
    name: "Zakaria El Mansouri",
    memberId: "RCA-2025-00147",
    type: "VIP",
    since: "Janvier 2025",
    photoUrl: "/placeholder-user.jpg",
}

const typeConfig = {
    VIP: { icon: Crown, label: "Membre VIP", gradient: "from-amber-500 to-yellow-400", text: "text-amber-400" },
    Standard: { icon: Shield, label: "Membre Standard", gradient: "from-blue-500 to-blue-400", text: "text-blue-400" },
    Supporter: { icon: Star, label: "Supporter RAC", gradient: "from-[#006400] to-[#00A86B]", text: "text-[#00A86B]" },
}

export default function MemberCardPage() {
    const router = useRouter()
    const [isFlipped, setIsFlipped] = useState(false)

    useEffect(() => {
        const isLoggedIn = localStorage.getItem("isLoggedIn")
        if (!isLoggedIn) router.push("/login")
    }, [router])

    const config = typeConfig[memberData.type]
    const TypeIcon = config.icon

    return (
        <DashboardLayout>
            <div className="min-h-[calc(100vh-8rem)] rounded-2xl shadow-sm border border-slate-200 bg-zinc-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
                {/* Background ambience */}
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00A86B]/8 rounded-full blur-[150px]" />
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#006400]/10 rounded-full blur-[120px]" />

                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-10 z-10"
                >
                    <h1 className="text-2xl font-bold text-white">Carte de Membre Digitale</h1>
                    <p className="text-sm text-white/40 mt-1">Cliquez sur la carte pour voir le QR Code</p>
                </motion.div>

                {/* 3D Flip Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="relative z-10 cursor-pointer"
                    style={{ perspective: "1200px" }}
                    onClick={() => setIsFlipped(!isFlipped)}
                >
                    <motion.div
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformStyle: "preserve-3d" }}
                        className="relative w-[420px] h-[260px]"
                    >
                        {/* Front Side */}
                        <div
                            className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl shadow-[#00A86B]/20"
                            style={{ backfaceVisibility: "hidden" }}
                        >
                            <div className="w-full h-full bg-gradient-to-br from-[#003300] via-[#004d00] to-[#006400] p-6 relative">
                                {/* Pattern overlay */}
                                <div className="absolute inset-0 opacity-5" style={{
                                    backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                                    backgroundSize: "24px 24px"
                                }} />
                                {/* Shine effect */}
                                <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-2xl" />

                                {/* Header */}
                                <div className="relative flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-2">
                                        <div className="relative w-8 h-8">
                                            <Image src="/raja-logo.png" alt="Raja" fill className="object-contain" />
                                        </div>
                                        <span className="text-white/80 text-xs font-bold tracking-wider uppercase">Raja Club Athletic</span>
                                    </div>
                                    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r ${config.gradient}`}>
                                        <TypeIcon size={12} className="text-white" />
                                        <span className="text-[10px] font-bold text-white">{config.label}</span>
                                    </div>
                                </div>

                                {/* Member Info */}
                                <div className="relative flex items-center gap-4">
                                    <div className="relative">
                                        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#00A86B]/50 shadow-lg shadow-[#00A86B]/20">
                                            <Image src={memberData.photoUrl} alt={memberData.name} fill className="object-cover" />
                                        </div>
                                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#00A86B] rounded-full flex items-center justify-center">
                                            <Shield size={10} className="text-white" />
                                        </div>
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-white tracking-tight">{memberData.name}</h2>
                                        <p className="text-xs text-white/50 font-mono mt-0.5">{memberData.memberId}</p>
                                        <p className="text-xs text-white/40 mt-1">Depuis {memberData.since}</p>
                                    </div>
                                </div>

                                {/* Bottom decoration */}
                                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
                                    <div className="flex gap-4">
                                        {[0, 1, 2, 3].map(i => (
                                            <div key={i} className="flex gap-1">
                                                {"••••".split("").map((d, j) => (
                                                    <span key={j} className="text-white/30 text-xs">•</span>
                                                ))}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="w-8 h-6 rounded bg-gradient-to-br from-amber-300 to-amber-600 opacity-80" />
                                </div>
                            </div>
                        </div>

                        {/* Back Side */}
                        <div
                            className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl shadow-[#00A86B]/20"
                            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                        >
                            <div className="w-full h-full bg-gradient-to-br from-[#002200] via-[#003d00] to-[#005500] p-6 flex flex-col items-center justify-center relative">
                                {/* Magnetic stripe */}
                                <div className="absolute top-8 left-0 right-0 h-10 bg-zinc-900/80" />

                                <div className="bg-white p-3 rounded-xl shadow-lg mt-4">
                                    <QRCodeSVG
                                        value={`https://raja-club.ma/member/${memberData.memberId}`}
                                        size={130}
                                        bgColor="#ffffff"
                                        fgColor="#003300"
                                        level="H"
                                        includeMargin={false}
                                    />
                                </div>
                                <p className="text-xs text-white/60 mt-3 font-mono">{memberData.memberId}</p>
                                <p className="text-[10px] text-white/30 mt-1">Scannez pour vérification</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Flip hint */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="flex items-center gap-2 text-white/30 text-xs mt-6 z-10"
                >
                    <RotateCcw size={14} />
                    Cliquez pour retourner la carte
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex gap-4 mt-8 z-10"
                >
                    <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#006400] to-[#00A86B] text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-[#00A86B]/20">
                        <Download size={16} />
                        Télécharger la Carte
                    </button>
                    <button
                        onClick={() => router.push("/scanner")}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 backdrop-blur-sm text-white text-sm font-semibold border border-white/10 hover:bg-white/15 transition-colors"
                    >
                        <ScanLine size={16} />
                        Scanner Présence
                    </button>
                </motion.div>
            </div>
        </DashboardLayout>
    )
}
