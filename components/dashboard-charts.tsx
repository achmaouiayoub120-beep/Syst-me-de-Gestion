"use client"

import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell,
    BarChart, Bar
} from "recharts"
import { motion } from "framer-motion"
import { TrendingUp, PieChart as PieChartIcon, BarChart3 } from "lucide-react"

// --- Data Models ---

const revenueData = [
    { month: "Oct", revenue: 18500 },
    { month: "Nov", revenue: 22000 },
    { month: "Déc", revenue: 19800 },
    { month: "Jan", revenue: 28400 },
    { month: "Fév", revenue: 31200 },
    { month: "Mar", revenue: 35600 },
]

const paymentData = [
    { name: "Payée", value: 68, color: "#16A34A" }, // Emerald Green
    { name: "En attente", value: 18, color: "#F59E0B" }, // Yellow
    { name: "En retard", value: 14, color: "#EF4444" }, // Red
]

const activitiesData = [
    { name: "Seniors", participants: 120 },
    { name: "U19", participants: 85 },
    { name: "U17", participants: 140 },
    { name: "Féminines", participants: 65 },
    { name: "Amateurs", participants: 210 },
]

// --- Custom Tooltip ---

function CustomTooltip({ active, payload, label, unit = "" }: { active?: boolean; payload?: Array<{ value: number }>; label?: string, unit?: string }) {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white border border-slate-200 rounded-lg px-4 py-3 shadow-lg">
                <p className="text-xs text-slate-500 mb-1">{label}</p>
                <p className="text-sm font-bold text-[#006400]">
                    {payload[0].value.toLocaleString()} {unit}
                </p>
            </div>
        )
    }
    return null
}

// --- Main Component ---

export function DashboardCharts() {
    return (
        <div className="w-full space-y-4 lg:space-y-6">

            {/* Top Row: Line (Area) Chart & Doughnut Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">

                {/* 1. Line/Area Chart: Membership Payments Evolution */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                                <TrendingUp size={20} className="text-[#16A34A]" />
                                Évolution des Paiements
                            </h3>
                            <p className="text-xs text-slate-500 mt-1">Sur les 6 derniers mois (MAD)</p>
                        </div>
                        <span className="text-xs text-[#16A34A] bg-[#16A34A]/10 px-3 py-1 rounded-full font-semibold border border-[#16A34A]/20">
                            +18.2%
                        </span>
                    </div>

                    <div className="h-[300px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorRevenueLight" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#16A34A" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                                <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                                <Tooltip content={<CustomTooltip unit="MAD" />} cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '3 3' }} />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#16A34A"
                                    strokeWidth={3}
                                    fill="url(#colorRevenueLight)"
                                    activeDot={{ r: 6, fill: "#16A34A", stroke: "#ffffff", strokeWidth: 3 }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* 2. Doughnut Chart: Payment Status */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                    <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2 mb-2">
                        <PieChartIcon size={20} className="text-[#16A34A]" />
                        Statut des Paiements
                    </h3>
                    <p className="text-xs text-slate-500 mb-6">Répartition par état</p>

                    <div className="h-[220px] w-full flex-1 relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={paymentData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={65}
                                    outerRadius={90}
                                    paddingAngle={4}
                                    dataKey="value"
                                    strokeWidth={0}
                                    animationBegin={200}
                                    animationDuration={1000}
                                >
                                    {paymentData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" }}
                                    itemStyle={{ color: "#0f172a", fontSize: "12px", fontWeight: "bold" }}
                                    formatter={(value: number) => [`${value}%`, "Proportion"]}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Label */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-2">
                            <span className="text-3xl font-bold text-slate-900 tracking-tight">68%</span>
                            <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Payée</span>
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="space-y-3 mt-4">
                        {paymentData.map((item) => (
                            <div key={item.name} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-slate-600 font-medium">{item.name}</span>
                                </div>
                                <span className="font-bold text-slate-900 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Bottom Row: Bar Chart */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                            <BarChart3 size={20} className="text-[#16A34A]" />
                            Activités & Participants
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">Nombre d&apos;adhérents par catégorie</p>
                    </div>
                </div>

                <div className="h-[300px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={activitiesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                            <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                            <Tooltip
                                content={<CustomTooltip unit="membres" />}
                                cursor={{ fill: "#f1f5f9" }}
                            />
                            <Bar
                                dataKey="participants"
                                name="Participants"
                                radius={[6, 6, 0, 0]}
                                barSize={40}
                                animationDuration={1500}
                                animationEasing="ease-out"
                            >
                                {activitiesData.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={index % 2 === 0 ? "#16A34A" : "#006400"}
                                        className="hover:opacity-80 transition-opacity duration-300 cursor-pointer"
                                    />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>

        </div>
    )
}
