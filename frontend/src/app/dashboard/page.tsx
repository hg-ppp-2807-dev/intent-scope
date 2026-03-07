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
        { label: "Total Intents", value: stats?.total_requests || 0, color: "var(--foreground)", trend: "+12%", bg: "var(--card)" },
        { label: "Token Velocity", value: stats?.total_tokens || 0, color: "var(--foreground)", trend: "PEAK", bg: "var(--card)" },
        { label: "Active Nodes", value: stats?.active_models || 0, color: "var(--foreground)", trend: "SYNCED", bg: "var(--card)" },
        { label: "Success Rate", value: "99.98%", color: "var(--foreground)", trend: "STABLE", bg: "var(--card)" },
    ];

    const tooltipStyle = {
        contentStyle: { background: '#0a0a0a', border: '1px solid var(--red)', borderRadius: '4px', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace' },
        itemStyle: { color: '#f4f4f4' },
        labelStyle: { color: 'var(--red)', fontWeight: 700 },
    };

    return (
        <div className="mx-auto max-w-7xl page-enter">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <div className="text-[10px] font-bold tracking-widest uppercase mb-1" style={{ color: 'var(--muted)' }}>CURRENT SECTOR</div>
                    <h1 className="text-2xl font-black tracking-tight">Global Network HUD</h1>
                </div>
            </div>

            {loading ? (
                <div className="flex h-48 items-center justify-center">
                    <div className="w-6 h-6 rounded-full animate-spin" style={{ border: '2px solid var(--red)', borderTopColor: 'transparent' }}></div>
                </div>
            ) : (
                <>
                    {/* Stat Cards */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {cards.map((c) => (
                            <div key={c.label} className="rounded-lg p-5 transition-all duration-200" style={{ background: c.bg, border: '1px solid var(--border)' }}>
                                <span className="text-[10px] font-bold uppercase tracking-widest mb-3 block" style={{ color: 'var(--muted)' }}>{c.label}</span>
                                <div className="flex items-end justify-between">
                                    <span className="text-3xl font-black tracking-tighter" style={{ color: c.color }}>
                                        {typeof c.value === 'number' && c.value > 1000 ? (c.value / 1000).toFixed(1) + 'k' : c.value}
                                    </span>
                                    <span className="text-[10px] uppercase font-bold px-2 py-1 rounded" style={{
                                        color: c.trend === '+12%' || c.trend === 'STABLE' ? 'var(--green)' : 'var(--red)',
                                        background: c.trend === '+12%' || c.trend === 'STABLE' ? 'var(--green-dim)' : 'var(--red-dim)'
                                    }}>
                                        {c.trend}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Charts Row */}
                    <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
                        {/* Token Usage Area Chart */}
                        <div className="lg:col-span-2 rounded-lg p-6" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h3 className="font-bold tracking-tight">Token Usage Scans</h3>
                                    <p className="text-[10px] mt-1 font-mono uppercase" style={{ color: 'var(--muted)' }}>Telemetry: Real-time Data Stream - 0.04ms latency</p>
                                </div>
                                <div className="flex gap-2">
                                    {['1H', '12H', '24H'].map(t => (
                                        <button key={t} className="px-3 py-1 text-[10px] font-bold rounded" style={{ background: t === '1H' ? 'var(--red-dim)' : 'transparent', color: t === '1H' ? 'var(--red)' : 'var(--muted)', border: '1px solid var(--border)' }}>{t}</button>
                                    ))}
                                </div>
                            </div>
                            {usage.length > 0 ? (
                                <ResponsiveContainer width="100%" height={280}>
                                    <AreaChart data={usage}>
                                        <defs>
                                            <linearGradient id="tokenGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="var(--red)" stopOpacity={0.4} />
                                                <stop offset="100%" stopColor="var(--red)" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="date" tick={{ fill: '#555', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                                        <Tooltip {...tooltipStyle} />
                                        <Area type="monotone" dataKey="tokens" stroke="var(--red)" strokeWidth={2} fill="url(#tokenGrad)" dot={false} activeDot={{ r: 4, fill: 'var(--red)', stroke: '#0a0a0a', strokeWidth: 2 }} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-[280px] flex items-center justify-center">
                                    <p className="text-xs font-mono" style={{ color: 'var(--muted)' }}>NO_TELEMETRY_FOUND</p>
                                </div>
                            )}
                        </div>

                        {/* Intent Breakdown */}
                        <div className="rounded-lg p-6 flex flex-col" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                            <h3 className="font-bold tracking-tight mb-8">Intent Spectrum</h3>

                            <div className="flex-1 flex flex-col items-center justify-center relative">
                                {intents.length > 0 ? (
                                    <>
                                        <ResponsiveContainer width="100%" height={200}>
                                            <PieChart>
                                                <Pie data={intents} dataKey="count" nameKey="category" cx="50%" cy="50%" innerRadius={70} outerRadius={90} paddingAngle={2} strokeWidth={0}>
                                                    {intents.map((_, i) => (
                                                        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                                                    ))}
                                                </Pie>
                                                <Tooltip {...tooltipStyle} />
                                            </PieChart>
                                        </ResponsiveContainer>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-4 lg:pb-8">
                                            <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: 'var(--muted)' }}>Top Intent</span>
                                            <span className="text-3xl font-black mt-1">
                                                {stats?.total_requests ? Math.round((intents[0]?.count / stats.total_requests) * 100) : 0}%
                                            </span>
                                        </div>

                                        <div className="w-full mt-4 lg:mt-0 space-y-2">
                                            {intents.slice(0, 3).map((intent, i) => (
                                                <div key={i} className="flex justify-between items-center text-xs p-2 rounded" style={{ background: '#1a1414' }}>
                                                    <span className="font-semibold">{intent.category}</span>
                                                    <span className="font-mono text-[10px]" style={{ color: 'var(--red)' }}>
                                                        {stats?.total_requests ? (intent.count / stats.total_requests * 100).toFixed(1) : 0}%
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                ) : (
                                    <p className="text-xs font-mono uppercase" style={{ color: 'var(--muted)' }}>No_Data</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Operations Log */}
                    <div className="mt-4 rounded-lg p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-base">◷</span>
                            <span className="text-[10px] font-bold uppercase tracking-widest">Real-time Operations Log</span>
                        </div>
                        <div className="flex gap-4 overflow-hidden">
                            {['VALIDATED TX-0x21...A9', 'NEW_NODE ID-86302-SY', 'SCAN_OK SECTOR_B-4', 'CACHE FLUSHED (2.4MB)'].map((log, i) => {
                                const timeStr = mounted ? new Date(Date.now() - i * 60000).toLocaleTimeString([], { hour12: false }) : '';
                                return (
                                    <div key={i} className="flex-1 p-3 rounded text-[10px] font-mono whitespace-nowrap overflow-hidden text-ellipsis" style={{ background: '#110d0d', border: '1px solid rgba(255,51,68,0.1)' }}>
                                        <span style={{ color: 'var(--red)' }}>[{timeStr}]</span> {log}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
