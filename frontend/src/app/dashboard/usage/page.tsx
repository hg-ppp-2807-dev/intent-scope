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
        contentStyle: { background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', fontSize: '12px', fontFamily: 'JetBrains Mono, monospace' },
        itemStyle: { color: '#e8e4df' },
        labelStyle: { color: '#6b6b6b', fontWeight: 600 },
    };

    return (
        <div className="mx-auto max-w-6xl page-enter">
            <div className="mb-10">
                <h1 className="text-3xl font-bold tracking-tight">Usage & Logs</h1>
                <p className="text-sm mt-2" style={{ color: 'var(--muted)' }}>Request history and token consumption breakdown.</p>
            </div>

            {loading ? (
                <div className="flex h-48 items-center justify-center">
                    <div className="w-6 h-6 rounded-full animate-spin" style={{ border: '2px solid var(--red)', borderTopColor: 'transparent' }}></div>
                </div>
            ) : (
                <>
                    {/* Charts */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
                        {/* Daily Requests Bar Chart */}
                        <div className="rounded-xl p-6" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-2 h-2 rounded-full" style={{ background: 'var(--red)', boxShadow: '0 0 8px var(--red)' }}></div>
                                <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--red)' }}>Daily Requests</h3>
                            </div>
                            {usage.length > 0 ? (
                                <ResponsiveContainer width="100%" height={200}>
                                    <BarChart data={usage}>
                                        <XAxis dataKey="date" tick={{ fill: '#555', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fill: '#555', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} width={32} />
                                        <Tooltip {...tooltipStyle} />
                                        <Bar dataKey="requests" fill="#e84142" radius={[4, 4, 0, 0]} maxBarSize={28} />
                                    </BarChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-[200px] flex items-center justify-center">
                                    <p className="text-xs" style={{ color: 'var(--muted)' }}>No data yet.</p>
                                </div>
                            )}
                        </div>

                        {/* Token Burn Rate Area Chart */}
                        <div className="rounded-xl p-6" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-2 h-2 rounded-full" style={{ background: 'var(--green)', boxShadow: '0 0 8px var(--green)' }}></div>
                                <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--green)' }}>Token Burn Rate</h3>
                            </div>
                            {usage.length > 0 ? (
                                <ResponsiveContainer width="100%" height={200}>
                                    <AreaChart data={usage}>
                                        <defs>
                                            <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#2ecc71" stopOpacity={0.25} />
                                                <stop offset="100%" stopColor="#2ecc71" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="date" tick={{ fill: '#555', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fill: '#555', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} width={40} />
                                        <Tooltip {...tooltipStyle} />
                                        <Area type="monotone" dataKey="tokens" stroke="#2ecc71" strokeWidth={2} fill="url(#greenGrad)" dot={false} activeDot={{ r: 4, fill: '#2ecc71', stroke: '#0e0e0e', strokeWidth: 2 }} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-[200px] flex items-center justify-center">
                                    <p className="text-xs" style={{ color: 'var(--muted)' }}>No data yet.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Request Logs Table */}
                    <div className="rounded-xl overflow-hidden" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                        <div className="px-6 py-4 flex items-center gap-2" style={{ borderBottom: '1px solid var(--border)' }}>
                            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--yellow)', boxShadow: '0 0 8px var(--yellow)' }}></div>
                            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--yellow)' }}>Recent Requests</span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                        <th className="px-6 py-3 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Time</th>
                                        <th className="px-6 py-3 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Model</th>
                                        <th className="px-6 py-3 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Intent</th>
                                        <th className="px-6 py-3 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Risk</th>
                                        <th className="px-6 py-3 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Tokens</th>
                                        <th className="px-6 py-3 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Latency</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {requests.length === 0 ? (
                                        <tr><td colSpan={6} className="px-6 py-10 text-center text-sm" style={{ color: 'var(--muted)' }}>
                                            No logs yet. Try the Playground.
                                        </td></tr>
                                    ) : (
                                        requests.map((req) => (
                                            <tr key={req.id} className="transition-colors" style={{ borderBottom: '1px solid #1a1a1a' }}
                                                onMouseEnter={e => (e.currentTarget.style.background = 'var(--card-hover)')}
                                                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                                            >
                                                <td className="px-6 py-3 whitespace-nowrap font-mono text-xs" style={{ color: 'var(--muted)' }}>
                                                    {new Date(req.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                                                </td>
                                                <td className="px-6 py-3 font-mono text-xs" style={{ color: 'var(--yellow)' }}>{req.model}</td>
                                                <td className="px-6 py-3">
                                                    {req.intent_category ? (
                                                        <span className="text-xs font-semibold px-2 py-1 rounded" style={{ background: 'var(--red-dim)', color: 'var(--red)' }}>{req.intent_category}</span>
                                                    ) : "—"}
                                                </td>
                                                <td className="px-6 py-3">
                                                    <span className="text-xs font-bold uppercase" style={{ color: riskColor(req.risk_level) }}>
                                                        {req.risk_level || "—"}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-3 font-mono text-xs">{req.total_tokens || 0}</td>
                                                <td className="px-6 py-3 font-mono text-xs" style={{ color: 'var(--muted)' }}>{Math.round(req.latency_ms)}ms</td>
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
