"use client";

import { useEffect, useState } from "react";
import { useApi } from "@/lib/api";

export default function DashboardOverview() {
    const api = useApi();
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.getOverview().then(setStats).catch(console.error).finally(() => setLoading(false));
    }, []);

    const cards = [
        { label: "Total Requests", value: stats?.total_requests || 0, color: "var(--red)", bg: "var(--red-dim)", icon: "↗" },
        { label: "Tokens Consumed", value: stats?.total_tokens || 0, color: "var(--yellow)", bg: "var(--yellow-dim)", icon: "⚡" },
        { label: "Models Active", value: stats?.active_models || 0, color: "var(--green)", bg: "var(--green-dim)", icon: "◎" },
        { label: "Today", value: stats?.requests_today || 0, color: "var(--red)", bg: "var(--red-dim)", icon: "◷" },
    ];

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

                    {/* Activity Panels */}
                    <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
                        <div className="rounded-xl p-6 flex flex-col" style={{ background: 'var(--card)', border: '1px solid var(--border)', minHeight: '280px' }}>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2 h-2 rounded-full" style={{ background: 'var(--yellow)', boxShadow: '0 0 8px var(--yellow)' }}></div>
                                <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--yellow)' }}>Token Usage Trend</h3>
                            </div>
                            <div className="flex-1 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-4xl mb-3" style={{ opacity: 0.2 }}>📊</div>
                                    <p className="text-xs font-medium" style={{ color: 'var(--muted)' }}>Charts coming in next release</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl p-6 flex flex-col" style={{ background: 'var(--card)', border: '1px solid var(--border)', minHeight: '280px' }}>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2 h-2 rounded-full" style={{ background: 'var(--green)', boxShadow: '0 0 8px var(--green)' }}></div>
                                <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--green)' }}>Intent Distribution</h3>
                            </div>
                            <div className="flex-1 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-4xl mb-3" style={{ opacity: 0.2 }}>🧠</div>
                                    <p className="text-xs font-medium" style={{ color: 'var(--muted)' }}>Send prompts to see classification breakdown</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
