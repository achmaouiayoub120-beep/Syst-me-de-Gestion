"use client"

import { motion } from "framer-motion"
import {
    Users, Trophy, Activity, DollarSign,
    UserPlus, CreditCard, Calendar, ArrowUpRight,
    Bell, ArrowRight
} from "lucide-react"
import { DashboardCharts } from "@/components/dashboard-charts"
import { DashboardLayout } from "@/components/dashboard-layout"

// KPI data
const kpiData = [
    { label: "Total Members", value: "1,847", icon: Users, growth: "+12%", trend: "up" },
    { label: "Supporters", value: "1,203", icon: Trophy, growth: "+8%", trend: "up" },
    { label: "Activities", value: "42", icon: Activity, growth: "+5", trend: "up" },
    { label: "Monthly Revenue", value: "35,600 MAD", icon: DollarSign, growth: "+18%", trend: "up" },
]

// Recent Activity data for the Table
const recentActivity = [
    { id: 1, action: "New Member Registration", details: "Karim Benzema", type: "member", time: "5 min ago", amount: "-", status: "Completed" },
    { id: 2, action: "Payment Received", details: "300 MAD - Zakaria El Mansouri", type: "payment", time: "23 min ago", amount: "+300.00 MAD", status: "Completed" },
    { id: 3, action: "Activity Created", details: "Séance Tactique", type: "activity", time: "1 hour ago", amount: "-", status: "Pending" },
    { id: 4, action: "Late Payment Alert", details: "Hamza Berrada (30 days)", type: "alert", time: "3 hours ago", amount: "-300.00 MAD", status: "Failed" },
    { id: 5, action: "Coach Assigned", details: "Rachid El Idrissi → Seniors", type: "coach", time: "4 hours ago", amount: "-", status: "Completed" },
]

export default function DashboardPage() {
    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
                        <p className="text-sm text-slate-500 mt-1">Welcome back, here's what's happening today.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => alert("Génération du rapport en cours...")}
                            className="px-4 py-2 bg-white border border-slate-200 text-sm font-medium text-slate-700 rounded-lg shadow-sm hover:bg-slate-50 transition-colors"
                        >
                            Generate Report
                        </button>
                        <button
                            onClick={() => window.location.href = "/"}
                            className="px-4 py-2 bg-[#006400] text-white text-sm font-medium rounded-lg shadow-sm hover:bg-[#004d00] transition-colors shadow-[#006400]/20"
                        >
                            Add New Member
                        </button>
                    </div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                    {kpiData.map((kpi, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.4 }}
                            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-sm font-medium text-slate-500">{kpi.label}</p>
                                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-[#16A34A] group-hover:bg-[#16A34A]/10 transition-colors">
                                    <kpi.icon size={16} />
                                </div>
                            </div>
                            <div className="flex items-end justify-between">
                                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{kpi.value}</h3>
                                <div className="flex items-center gap-1 text-sm font-medium text-[#16A34A] bg-[#16A34A]/10 px-2 py-0.5 rounded">
                                    <ArrowUpRight size={14} />
                                    {kpi.growth}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Charts Component */}
                <DashboardCharts />

                {/* Modern Table: Recent Activity */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden"
                >
                    <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-white">
                        <div>
                            <h3 className="text-base font-semibold text-slate-900">Recent Activity</h3>
                            <p className="text-sm text-slate-500 mt-1">Latest actions across the platform</p>
                        </div>
                        <button
                            onClick={() => window.location.href = "/"}
                            className="text-sm font-medium text-[#16A34A] hover:text-[#006400] flex items-center gap-1 transition-colors"
                        >
                            View All <ArrowRight size={16} />
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-4 font-medium">Action</th>
                                    <th className="px-6 py-4 font-medium">Details</th>
                                    <th className="px-6 py-4 font-medium">Amount</th>
                                    <th className="px-6 py-4 font-medium">Status</th>
                                    <th className="px-6 py-4 font-medium text-right">Time</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {recentActivity.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center
                                                    ${item.type === 'member' ? 'bg-blue-100 text-blue-600' :
                                                        item.type === 'payment' ? 'bg-emerald-100 text-emerald-600' :
                                                            item.type === 'activity' ? 'bg-purple-100 text-purple-600' :
                                                                item.type === 'alert' ? 'bg-red-100 text-red-600' :
                                                                    'bg-amber-100 text-amber-600'}
                                                `}>
                                                    {item.type === 'member' && <UserPlus size={14} />}
                                                    {item.type === 'payment' && <CreditCard size={14} />}
                                                    {item.type === 'activity' && <Calendar size={14} />}
                                                    {item.type === 'alert' && <Bell size={14} />}
                                                    {item.type === 'coach' && <Users size={14} />}
                                                </div>
                                                <span className="font-medium text-slate-900">{item.action}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500">{item.details}</td>
                                        <td className="px-6 py-4">
                                            <span className={`font-medium ${item.amount.startsWith('+') ? 'text-emerald-600' : item.amount.startsWith('-') && item.amount !== '-' ? 'text-slate-900' : 'text-slate-400'}`}>
                                                {item.amount}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium border
                                                ${item.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                                    item.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                                        'bg-red-50 text-red-700 border-red-200'}
                                            `}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right text-slate-400 whitespace-nowrap">{item.time}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

            </div>
        </DashboardLayout>
    )
}
