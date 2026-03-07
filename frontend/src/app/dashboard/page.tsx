"use client";

import { useEffect, useState } from "react";
import { useApi } from "@/lib/api";
import {
    AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend,
} from "recharts";

const PIE_COLORS = ["var(--red)", "var(--yellow)", "var(--green)", "#8884d8", "#82ca9d"];

export default function DashboardOverview() {
    const api = useApi();
    const [stats, setStats] = useState<any>(null);
    const [usage, setUsage] = useState<any[]>([]);
    const [intents, setIntents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.getOverview(),
            api.getUsage(14),
            api.getIntentBreakdown(),
        ]).then(([s, u, i]) => {
            setStats(s);
            setUsage(u);
            setIntents(i);
        }).catch(console.error).finally(() => setLoading(false));
    }, []);

    const cards = [
        { label: "Total Requests", value: stats?.total_requests || 0, color: "var(--red)", bg: "var(--red-dim)", icon: "↗" },
        { label: "Tokens Consumed", value: stats?.total_tokens || 0, color: "var(--yellow)", bg: "var(--yellow-dim)", icon: "⚡" },
        { label: "Models Active", value: stats?.active_models || 0, color: "var(--green)", bg: "var(--green-dim)", icon: "◎" },
        { label: "Today", value: stats?.requests_today || 0, color: "var(--red)", bg: "var(--red-dim)", icon: "◷" },
    ];

    const tooltipStyle = {
        contentStyle: { background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', fontSize: '12px', fontFamily: 'JetBrains Mono, monospace' },
        itemStyle: { color: '#e8e4df' },
        labelStyle: { color: '#6b6b6b', fontWeight: 600 },
    };

    return (
        <div className="mx-auto max-w-6xl page-enter">
            <div className="mb-10">
                <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
                <p className="text-sm mt-2" style={{ color: 'var(--muted)' }}>Real-time gateway metrics and system health.</p>
            </div>

            {loading ? (
                <div className="flex h-48 items-center justify-center">
                    <div className="w-6 h-6 rounded-full animate-spin" style={{ border: '2px solid var(--red)', borderTopColor: 'transparent' }}></div>
                </div>
            ) : (
                <>
                    {/* Stat Cards */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {cards.map((c) => (
                            <div key={c.label} className="rounded-xl p-5 transition-all duration-200 hover:translate-y-[-2px]" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>{c.label}</span>
                                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-base" style={{ background: c.bg, color: c.color }}>{c.icon}</span>
                                </div>
                                <p className="text-3xl font-bold tracking-tight" style={{ color: c.color }}>{c.value.toLocaleString()}</p>
                            </div>
                        ))}
                    </div>

                    {/* Charts Row */}
                    <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
                        {/* Token Usage Area Chart */}
                        <div className="lg:col-span-2 rounded-xl p-6" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-2 h-2 rounded-full" style={{ background: 'var(--yellow)', boxShadow: '0 0 8px var(--yellow)' }}></div>
                                <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--yellow)' }}>Token Usage (14 days)</h3>
                            </div>
                            {usage.length > 0 ? (
                                <ResponsiveContainer width="100%" height={240}>
                                    <AreaChart data={usage}>
                                        <defs>
                                            <linearGradient id="tokenGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#f5a623" stopOpacity={0.3} />
                                                <stop offset="100%" stopColor="#f5a623" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="date" tick={{ fill: '#555', fontSize: 11, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fill: '#555', fontSize: 11, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} width={50} />
                                        <Tooltip {...tooltipStyle} />
                                        <Area type="monotone" dataKey="tokens" stroke="#f5a623" strokeWidth={2} fill="url(#tokenGrad)" dot={false} activeDot={{ r: 4, fill: '#f5a623', stroke: '#0e0e0e', strokeWidth: 2 }} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-[240px] flex items-center justify-center">
                                    <p className="text-xs" style={{ color: 'var(--muted)' }}>No usage data yet. Send some requests first.</p>
                                </div>
                            )}
                        </div>

                        {/* Intent Breakdown Pie */}
                        <div className="rounded-xl p-6" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-2 h-2 rounded-full" style={{ background: 'var(--green)', boxShadow: '0 0 8px var(--green)' }}></div>
                                <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--green)' }}>Intents</h3>
                            </div>
                            {intents.length > 0 ? (
                                <ResponsiveContainer width="100%" height={240}>
                                    <PieChart>
                                        <Pie data={intents} dataKey="count" nameKey="category" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} strokeWidth={0}>
                                            {intents.map((_, i) => (
                                                <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip {...tooltipStyle} />
                                        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px', fontFamily: 'JetBrains Mono', color: '#888' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-[240px] flex items-center justify-center">
                                    <p className="text-xs" style={{ color: 'var(--muted)' }}>No data yet.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
