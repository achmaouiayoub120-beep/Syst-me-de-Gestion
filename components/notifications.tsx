"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    Bell, X, CreditCard, UserPlus, AlertTriangle,
    Calendar, CheckCircle2, Clock
} from "lucide-react"

interface Notification {
    id: number
    type: "payment" | "member" | "alert" | "event"
    title: string
    message: string
    time: string
    read: boolean
}

const initialNotifications: Notification[] = [
    { id: 1, type: "alert", title: "Cotisation en retard", message: "Hamza Berrada – 30 jours de retard", time: "Il y a 10 min", read: false },
    { id: 2, type: "member", title: "Nouvel adhérent", message: "Karim Benzema a rejoint le club", time: "Il y a 25 min", read: false },
    { id: 3, type: "payment", title: "Paiement reçu", message: "300 MAD de Zakaria El Mansouri", time: "Il y a 1h", read: false },
    { id: 4, type: "event", title: "Activité demain", message: "Séance d'entraînement Seniors à 10h00", time: "Il y a 2h", read: true },
    { id: 5, type: "alert", title: "Cotisation en retard", message: "Imane Chami – 15 jours de retard", time: "Il y a 3h", read: true },
]

const typeConfig = {
    payment: { icon: CreditCard, color: "text-emerald-400", bg: "bg-emerald-400/10" },
    member: { icon: UserPlus, color: "text-blue-400", bg: "bg-blue-400/10" },
    alert: { icon: AlertTriangle, color: "text-red-400", bg: "bg-red-400/10" },
    event: { icon: Calendar, color: "text-purple-400", bg: "bg-purple-400/10" },
}

export function NotificationBell() {
    const [isOpen, setIsOpen] = useState(false)
    const [notifications, setNotifications] = useState(initialNotifications)
    const dropdownRef = useRef<HTMLDivElement>(null)

    const unreadCount = notifications.filter((n) => !n.read).length

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    const markAllRead = () => {
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    }

    const removeNotification = (id: number) => {
        setNotifications((prev) => prev.filter((n) => n.id !== id))
    }

    return (
        <div ref={dropdownRef} className="relative">
            {/* Bell Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all duration-200"
            >
                <Bell size={18} />
                {unreadCount > 0 && (
                    <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-red-500 rounded-full text-[10px] flex items-center justify-center font-bold text-white min-w-[18px] min-h-[18px]"
                    >
                        {unreadCount}
                    </motion.span>
                )}
            </button>

            {/* Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 top-full mt-2 w-96 bg-zinc-900/95 backdrop-blur-xl rounded-xl border border-white/10 shadow-2xl shadow-black/50 z-50 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
                            <h3 className="text-sm font-semibold text-white">Notifications</h3>
                            {unreadCount > 0 && (
                                <button
                                    onClick={markAllRead}
                                    className="text-xs text-[#00A86B] hover:text-[#00A86B]/80 font-medium flex items-center gap-1"
                                >
                                    <CheckCircle2 size={12} />
                                    Tout marquer lu
                                </button>
                            )}
                        </div>

                        {/* Notification List */}
                        <div className="max-h-[400px] overflow-y-auto">
                            {notifications.length === 0 ? (
                                <div className="p-8 text-center">
                                    <Bell size={24} className="text-white/20 mx-auto mb-2" />
                                    <p className="text-xs text-white/40">Aucune notification</p>
                                </div>
                            ) : (
                                notifications.map((notif, index) => {
                                    const config = typeConfig[notif.type]
                                    const Icon = config.icon
                                    return (
                                        <motion.div
                                            key={notif.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className={`flex items-start gap-3 px-4 py-3 hover:bg-white/5 transition-colors group relative ${!notif.read ? "bg-[#00A86B]/5" : ""
                                                }`}
                                        >
                                            {/* Unread dot */}
                                            {!notif.read && (
                                                <div className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#00A86B] rounded-full" />
                                            )}

                                            <div className={`p-2 rounded-lg ${config.bg} shrink-0 mt-0.5`}>
                                                <Icon size={14} className={config.color} />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-white">{notif.title}</p>
                                                <p className="text-xs text-white/50 mt-0.5">{notif.message}</p>
                                                <p className="text-[10px] text-white/30 mt-1 flex items-center gap-1">
                                                    <Clock size={10} />
                                                    {notif.time}
                                                </p>
                                            </div>

                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    removeNotification(notif.id)
                                                }}
                                                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded transition-all shrink-0"
                                            >
                                                <X size={12} className="text-white/40" />
                                            </button>
                                        </motion.div>
                                    )
                                })
                            )}
                        </div>

                        {/* Footer */}
                        <div className="px-4 py-2.5 border-t border-white/5 text-center">
                            <button className="text-xs text-[#00A86B] hover:text-[#00A86B]/80 font-medium">
                                Voir toutes les notifications
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
