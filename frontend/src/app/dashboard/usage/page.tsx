"use client";

import { useEffect, useState } from "react";
import { useApi } from "@/lib/api";
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
    AreaChart, Area,
} from "recharts";

export default function UsagePage() {
    const api = useApi();
    const [requests, setRequests] = useState<any[]>([]);
    const [usage, setUsage] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.getRequests(25),
            api.getUsage(14),
        ]).then(([r, u]) => { setRequests(r); setUsage(u); })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const riskColor = (r: string) => {
        if (r === "high") return "var(--red)";
        if (r === "medium") return "var(--yellow)";
        return "var(--green)";
    };

    const tooltipStyle = {
        contentStyle: { background: '#0a0a0a', border: '1px solid var(--border)', borderRadius: '4px', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace' },
        itemStyle: { color: '#f4f4f4' },
        labelStyle: { color: 'var(--red)', fontWeight: 700 },
    };

    return (
        <div className="mx-auto max-w-7xl page-enter">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <div className="text-[10px] font-bold tracking-widest uppercase mb-1" style={{ color: 'var(--muted)' }}>NETWORK TELEMETRY</div>
                    <h1 className="text-2xl font-black tracking-tight">Live Intents & Usage</h1>
                </div>
            </div>

            {loading ? (
                <div className="flex h-48 items-center justify-center">
                    <div className="w-6 h-6 rounded-full animate-spin" style={{ border: '2px solid var(--red)', borderTopColor: 'transparent' }}></div>
                </div>
            ) : (
                <>
                    {/* Charts */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                        {/* Daily Requests Bar Chart */}
                        <div className="rounded-lg p-6" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--red)' }}>Daily Requests</h3>
                                <span className="text-[10px] font-mono" style={{ color: 'var(--muted)' }}>Last 14 Days</span>
                            </div>
                            {usage.length > 0 ? (
                                <ResponsiveContainer width="100%" height={240}>
                                    <BarChart data={usage}>
                                        <XAxis dataKey="date" tick={{ fill: '#555', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                                        <Tooltip {...tooltipStyle} />
                                        <Bar dataKey="requests" fill="var(--red)" radius={[2, 2, 0, 0]} maxBarSize={28} />
                                    </BarChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-[240px] flex items-center justify-center">
                                    <p className="text-xs font-mono" style={{ color: 'var(--muted)' }}>NO_DATA_AVAILABLE</p>
                                </div>
                            )}
                        </div>

                        {/* Token Burn Rate Area Chart */}
                        <div className="rounded-lg p-6" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--green)' }}>Token Burn Rate</h3>
                                <span className="text-[10px] font-mono" style={{ color: 'var(--muted)' }}>Cumulative Value</span>
                            </div>
                            {usage.length > 0 ? (
                                <ResponsiveContainer width="100%" height={240}>
                                    <AreaChart data={usage}>
                                        <defs>
                                            <linearGradient id="greenGrad2" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="var(--green)" stopOpacity={0.4} />
                                                <stop offset="100%" stopColor="var(--green)" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="date" tick={{ fill: '#555', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                                        <Tooltip {...tooltipStyle} />
                                        <Area type="monotone" dataKey="tokens" stroke="var(--green)" strokeWidth={2} fill="url(#greenGrad2)" dot={false} activeDot={{ r: 4, fill: 'var(--green)', stroke: '#0a0a0a', strokeWidth: 2 }} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-[240px] flex items-center justify-center">
                                    <p className="text-xs font-mono" style={{ color: 'var(--muted)' }}>NO_DATA_AVAILABLE</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Request Logs Table */}
                    <div className="rounded-lg overflow-hidden" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                        <div className="px-5 py-4 flex items-center gap-3" style={{ borderBottom: '1px solid var(--border)', background: '#110d0d' }}>
                            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--red)', boxShadow: '0 0 8px var(--red)' }}></div>
                            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--red)' }}>Raw Intent Stream</span>
                            <span className="text-[10px] font-mono ml-auto" style={{ color: 'var(--muted)' }}>LIMIT 25</span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs font-mono">
                                <thead>
                                    <tr style={{ borderBottom: '1px solid #2a2a2a', background: 'rgba(255,255,255,0.02)' }}>
                                        <th className="px-5 py-3 font-bold tracking-widest" style={{ color: 'var(--muted)' }}>TIME</th>
                                        <th className="px-5 py-3 font-bold tracking-widest" style={{ color: 'var(--muted)' }}>MODEL_NODE</th>
                                        <th className="px-5 py-3 font-bold tracking-widest" style={{ color: 'var(--muted)' }}>INTENT_CLASS</th>
                                        <th className="px-5 py-3 font-bold tracking-widest" style={{ color: 'var(--muted)' }}>RISK</th>
                                        <th className="px-5 py-3 font-bold tracking-widest" style={{ color: 'var(--muted)' }}>TOKENS</th>
                                        <th className="px-5 py-3 font-bold tracking-widest" style={{ color: 'var(--muted)' }}>LATENCY</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {requests.length === 0 ? (
                                        <tr><td colSpan={6} className="px-5 py-10 text-center text-xs" style={{ color: 'var(--muted)' }}>
                                            AWAITING_TELEMETRY...
                                        </td></tr>
                                    ) : (
                                        requests.map((req) => (
                                            <tr key={req.id} className="transition-colors group" style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}
                                                onMouseEnter={e => (e.currentTarget.style.background = 'var(--card-hover)')}
                                                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                                            >
                                                <td className="px-5 py-3 whitespace-nowrap" style={{ color: '#888' }}>
                                                    {new Date(req.created_at).toLocaleTimeString([], { hour12: false })}
                                                </td>
                                                <td className="px-5 py-3" style={{ color: 'var(--yellow)' }}>{req.model}</td>
                                                <td className="px-5 py-3">
                                                    {req.intent_category ? (
                                                        <span className="px-2 py-1 rounded" style={{ border: '1px solid var(--red)', color: 'var(--red)', background: 'var(--red-dim)' }}>
                                                            {req.intent_category}
                                                        </span>
                                                    ) : <span className="opacity-30">UNKNOWN</span>}
                                                </td>
                                                <td className="px-5 py-3">
                                                    <span className="uppercase" style={{ color: riskColor(req.risk_level), textShadow: `0 0 10px ${riskColor(req.risk_level)}` }}>
                                                        {req.risk_level || "—"}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-3">{req.total_tokens || 0}</td>
                                                <td className="px-5 py-3" style={{ color: '#888' }}>{Math.round(req.latency_ms)}ms</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
