"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
    ScanLine, Camera, CheckCircle2, XCircle,
    User, Calendar, Shield, RotateCcw
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

interface ScanResult {
    success: boolean
    memberId: string
    name: string
    type: string
    status: string
    lastVisit: string
}

const mockResults: ScanResult[] = [
    { success: true, memberId: "RCA-2025-00147", name: "Zakaria El Mansouri", type: "VIP", status: "Actif", lastVisit: "28 Fév 2025" },
    { success: true, memberId: "RCA-2025-00203", name: "Imane Chami", type: "Standard", status: "Actif", lastVisit: "01 Mar 2025" },
    { success: false, memberId: "RCA-2024-00089", name: "Hamza Berrada", type: "Supporter", status: "Inactif", lastVisit: "15 Déc 2024" },
]

export default function ScannerPage() {
    const router = useRouter()
    const [isScanning, setIsScanning] = useState(false)
    const [scanResult, setScanResult] = useState<ScanResult | null>(null)
    const [scanCount, setScanCount] = useState(0)
    const scanLineRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const isLoggedIn = localStorage.getItem("isLoggedIn")
        if (!isLoggedIn) router.push("/login")
    }, [router])

    const handleScan = () => {
        setIsScanning(true)
        setScanResult(null)

        // Simulate scanning delay
        setTimeout(() => {
            const result = mockResults[scanCount % mockResults.length]
            setScanResult(result)
            setIsScanning(false)
            setScanCount((c) => c + 1)
        }, 2500)
    }

    const handleReset = () => {
        setScanResult(null)
        setIsScanning(false)
    }

    return (
        <DashboardLayout>
            <div className="min-h-[calc(100vh-8rem)] rounded-2xl shadow-sm border border-slate-200 bg-zinc-950 flex flex-col items-center p-4 relative overflow-hidden">
                {/* Background ambience */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00A86B]/5 rounded-full blur-[200px]" />

                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mt-16 mb-8 z-10"
                >
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <ScanLine size={24} className="text-[#00A86B]" />
                        <h1 className="text-2xl font-bold text-white">Scanner de Présence</h1>
                    </div>
                    <p className="text-sm text-white/40">Scannez le QR code du membre pour enregistrer sa présence</p>
                </motion.div>

                {/* Scanner Viewfinder */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="relative w-80 h-80 z-10 mb-8"
                >
                    {/* Outer frame */}
                    <div className="absolute inset-0 rounded-2xl border-2 border-white/10 bg-zinc-900/50 backdrop-blur-sm overflow-hidden">
                        {/* Camera feed simulation */}
                        <div className="absolute inset-2 rounded-xl bg-zinc-800/80 overflow-hidden">
                            {/* Grid pattern to simulate camera */}
                            <div className="absolute inset-0 opacity-20" style={{
                                backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
                                backgroundSize: "20px 20px"
                            }} />

                            {/* Scanning line animation */}
                            {isScanning && (
                                <motion.div
                                    ref={scanLineRef}
                                    className="absolute left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-[#00A86B] to-transparent shadow-[0_0_15px_rgba(0,168,107,0.8)]"
                                    animate={{ top: ["5%", "95%", "5%"] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                />
                            )}

                            {/* Camera icon when idle */}
                            {!isScanning && !scanResult && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                                    <Camera size={48} className="text-white/20" />
                                    <p className="text-xs text-white/30">Prêt à scanner</p>
                                </div>
                            )}

                            {/* Scan Result Overlay */}
                            <AnimatePresence>
                                {scanResult && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        className="absolute inset-0 flex items-center justify-center"
                                    >
                                        <div className={`w-20 h-20 rounded-full flex items-center justify-center ${scanResult.success ? "bg-[#00A86B]/20" : "bg-red-500/20"
                                            }`}>
                                            {scanResult.success ? (
                                                <CheckCircle2 size={48} className="text-[#00A86B]" />
                                            ) : (
                                                <XCircle size={48} className="text-red-500" />
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Corner brackets */}
                    {[
                        "top-0 left-0 border-t-2 border-l-2 rounded-tl-2xl",
                        "top-0 right-0 border-t-2 border-r-2 rounded-tr-2xl",
                        "bottom-0 left-0 border-b-2 border-l-2 rounded-bl-2xl",
                        "bottom-0 right-0 border-b-2 border-r-2 rounded-br-2xl",
                    ].map((pos, i) => (
                        <div key={i} className={`absolute w-12 h-12 ${pos} border-[#00A86B]`} />
                    ))}

                    {/* Scanning pulse */}
                    {isScanning && (
                        <motion.div
                            className="absolute inset-0 rounded-2xl border-2 border-[#00A86B]/40"
                            animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                    )}
                </motion.div>

                {/* Scan Button */}
                {!scanResult && (
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        onClick={handleScan}
                        disabled={isScanning}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="z-10 flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#006400] to-[#00A86B] text-white font-semibold text-sm shadow-lg shadow-[#00A86B]/25 disabled:opacity-50 transition-all"
                    >
                        {isScanning ? (
                            <>
                                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                                    <ScanLine size={18} />
                                </motion.div>
                                Scan en cours...
                            </>
                        ) : (
                            <>
                                <ScanLine size={18} />
                                Scanner un QR Code
                            </>
                        )}
                    </motion.button>
                )}

                {/* Scan Result Card */}
                <AnimatePresence>
                    {scanResult && (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 30 }}
                            className="z-10 w-full max-w-md"
                        >
                            <div className={`rounded-xl border p-6 backdrop-blur-sm ${scanResult.success
                                ? "bg-[#00A86B]/5 border-[#00A86B]/20"
                                : "bg-red-500/5 border-red-500/20"
                                }`}>
                                {/* Status header */}
                                <div className="flex items-center gap-3 mb-4">
                                    {scanResult.success ? (
                                        <CheckCircle2 size={24} className="text-[#00A86B]" />
                                    ) : (
                                        <XCircle size={24} className="text-red-500" />
                                    )}
                                    <div>
                                        <h3 className={`font-bold text-sm ${scanResult.success ? "text-[#00A86B]" : "text-red-400"}`}>
                                            {scanResult.success ? "Présence Enregistrée" : "Membre Inactif"}
                                        </h3>
                                        <p className="text-xs text-white/40">
                                            {scanResult.success ? "Accès autorisé" : "Veuillez contacter l'administration"}
                                        </p>
                                    </div>
                                </div>

                                {/* Member info */}
                                <div className="space-y-3 pt-4 border-t border-white/5">
                                    <div className="flex items-center gap-3">
                                        <User size={16} className="text-white/40" />
                                        <div>
                                            <p className="text-xs text-white/40">Nom</p>
                                            <p className="text-sm font-semibold text-white">{scanResult.name}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Shield size={16} className="text-white/40" />
                                        <div>
                                            <p className="text-xs text-white/40">Type / ID</p>
                                            <p className="text-sm text-white">{scanResult.type} · <span className="font-mono text-white/60">{scanResult.memberId}</span></p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Calendar size={16} className="text-white/40" />
                                        <div>
                                            <p className="text-xs text-white/40">Dernière visite</p>
                                            <p className="text-sm text-white">{scanResult.lastVisit}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Reset button */}
                                <button
                                    onClick={handleReset}
                                    className="w-full mt-5 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white/70 text-sm font-medium hover:bg-white/10 transition-colors"
                                >
                                    <RotateCcw size={14} />
                                    Nouveau scan
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Stats footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="absolute bottom-6 flex gap-6 text-center z-10"
                >
                    <div>
                        <p className="text-lg font-bold text-white">{scanCount}</p>
                        <p className="text-[10px] text-white/30 uppercase tracking-wider">Scans aujourd&apos;hui</p>
                    </div>
                    <div className="w-px bg-white/10" />
                    <div>
                        <p className="text-lg font-bold text-[#00A86B]">98%</p>
                        <p className="text-[10px] text-white/30 uppercase tracking-wider">Taux de succès</p>
                    </div>
                </motion.div>
            </div>
        </DashboardLayout>
    )
}
