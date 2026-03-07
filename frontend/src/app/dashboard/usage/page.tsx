"use client";

import { useEffect, useState } from "react";
import { useApi } from "@/lib/api";

export default function UsagePage() {
    const api = useApi();
    const [requests, setRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.getRequests(25).then(setRequests).catch(console.error).finally(() => setLoading(false));
    }, []);

    const riskColor = (r: string) => {
        if (r === "high") return "var(--red)";
        if (r === "medium") return "var(--yellow)";
        return "var(--green)";
    };

    return (
        <div className="mx-auto max-w-5xl page-enter">
            <div className="mb-10">
                <h1 className="text-3xl font-bold tracking-tight">Request Logs</h1>
                <p className="text-sm mt-2" style={{ color: 'var(--muted)' }}>Every request routed through the gateway.</p>
            </div>

            <div className="rounded-xl overflow-hidden" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                <div className="px-6 py-4 flex items-center gap-2" style={{ borderBottom: '1px solid var(--border)' }}>
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--green)', boxShadow: '0 0 8px var(--green)' }}></div>
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--green)' }}>Live</span>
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
                            {loading ? (
                                <tr><td colSpan={6} className="px-6 py-10 text-center">
                                    <div className="w-5 h-5 rounded-full animate-spin mx-auto" style={{ border: '2px solid var(--red)', borderTopColor: 'transparent' }}></div>
                                </td></tr>
                            ) : requests.length === 0 ? (
                                <tr><td colSpan={6} className="px-6 py-10 text-center text-sm" style={{ color: 'var(--muted)' }}>
                                    No logs yet. Try the Playground first.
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
        </div>
    );
}
