"use client";

import { useEffect, useState } from "react";
import { useApi } from "@/lib/api";

export default function KeysPage() {
    const api = useApi();
    const [keys, setKeys] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [newKey, setNewKey] = useState<string | null>(null);
    const [form, setForm] = useState({ label: "", budget: 10000 });

    const fetchKeys = () => {
        setLoading(true);
        api.getKeys().then(setKeys).finally(() => setLoading(false));
    };

    useEffect(() => { fetchKeys(); }, []);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await api.createKey({ label: form.label, max_budget_tokens: form.budget });
            setNewKey(res.raw_key);
            setForm({ label: "", budget: 10000 });
            fetchKeys();
        } catch { alert("Failed to create key"); }
    };

    const handleRevoke = async (id: number) => {
        if (confirm("Revoke this key permanently?")) {
            await api.revokeKey(id);
            fetchKeys();
        }
    };

    return (
        <div className="mx-auto max-w-5xl page-enter">
            <div className="mb-10">
                <h1 className="text-3xl font-bold tracking-tight">Virtual API Keys</h1>
                <p className="text-sm mt-2" style={{ color: 'var(--muted)' }}>Issue, manage, and revoke gateway access tokens.</p>
            </div>

            {/* New key banner */}
            {newKey && (
                <div className="mb-8 rounded-xl p-6" style={{ background: 'var(--green-dim)', border: '1px solid var(--green)' }}>
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-lg">✓</span>
                        <h3 className="font-bold" style={{ color: 'var(--green)' }}>Key Generated</h3>
                    </div>
                    <p className="text-sm mb-4" style={{ color: 'var(--muted)' }}>Copy now — this will not be shown again.</p>
                    <code className="block rounded-lg p-4 text-sm font-mono break-all" style={{ background: '#0e0e0e', color: 'var(--green)', border: '1px solid #2a2a2a' }}>
                        {newKey}
                    </code>
                    <button onClick={() => setNewKey(null)} className="mt-4 text-sm font-semibold underline underline-offset-4" style={{ color: 'var(--green)' }}>
                        Done
                    </button>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Key list */}
                <div className="lg:col-span-2">
                    {loading ? (
                        <div className="flex justify-center p-10">
                            <div className="w-6 h-6 rounded-full animate-spin" style={{ border: '2px solid var(--red)', borderTopColor: 'transparent' }}></div>
                        </div>
                    ) : keys.length === 0 ? (
                        <div className="rounded-xl p-10 text-center" style={{ background: 'var(--card)', border: '1px dashed var(--border)' }}>
                            <p style={{ color: 'var(--muted)' }}>No keys yet. Create one to get started.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {keys.map((k) => (
                                <div key={k.id} className="rounded-xl p-5 flex justify-between items-center transition-all duration-150 hover:translate-x-1" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                                    <div>
                                        <h4 className="font-semibold">{k.label || "Unnamed"}</h4>
                                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono" style={{ color: 'var(--muted)' }}>
                                            <span className="flex items-center gap-1.5">
                                                <span className="w-2 h-2 rounded-full" style={{ background: k.status === 'active' ? 'var(--green)' : 'var(--red)', boxShadow: k.status === 'active' ? '0 0 6px var(--green)' : 'none' }}></span>
                                                {k.status.toUpperCase()}
                                            </span>
                                            <span><span style={{ color: 'var(--yellow)' }}>{k.used_tokens}</span>/{k.max_budget_tokens} tokens</span>
                                        </div>
                                    </div>
                                    {k.status === 'active' && (
                                        <button onClick={() => handleRevoke(k.id)} className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all" style={{ background: 'var(--red-dim)', color: 'var(--red)' }}>
                                            Revoke
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Create form */}
                <div>
                    <form onSubmit={handleCreate} className="rounded-xl p-6 sticky top-8" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                        <h3 className="text-base font-bold mb-6 flex items-center gap-2">
                            <span style={{ color: 'var(--yellow)' }}>+</span> New Key
                        </h3>
                        <div className="space-y-5">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>Label</label>
                                <input
                                    type="text" required placeholder="e.g. Production Bot"
                                    className="w-full rounded-lg px-4 py-2.5 text-sm outline-none transition-colors"
                                    style={{ background: '#0e0e0e', border: '1px solid var(--border)', color: 'var(--foreground)' }}
                                    value={form.label} onChange={e => setForm({ ...form, label: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>Token Budget</label>
                                <input
                                    type="number" required min="1"
                                    className="w-full rounded-lg px-4 py-2.5 text-sm outline-none transition-colors"
                                    style={{ background: '#0e0e0e', border: '1px solid var(--border)', color: 'var(--foreground)' }}
                                    value={form.budget} onChange={e => setForm({ ...form, budget: parseInt(e.target.value) })}
                                />
                            </div>
                            <button type="submit" className="w-full rounded-lg py-3 text-sm font-bold uppercase tracking-widest transition-all active:scale-[0.98]" style={{ background: 'var(--red)', color: '#fff' }}>
                                Generate
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
