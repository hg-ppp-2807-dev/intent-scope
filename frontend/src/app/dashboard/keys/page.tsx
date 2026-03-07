"use client";

import { useEffect, useState } from "react";
import { useApi } from "@/lib/api";

export default function KeysPage() {
    const api = useApi();
    const [keys, setKeys] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [newKey, setNewKey] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    // Create Form State
    const [label, setLabel] = useState("");
    const [budget, setBudget] = useState(10000);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fetchKeys = () => {
        setLoading(true);
        api.getKeys().then(setKeys).catch(console.error).finally(() => setLoading(false));
    };

    useEffect(() => { fetchKeys(); }, []);

    const create = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const res = await api.createKey({ label, max_budget_tokens: budget });
            setNewKey(res.raw_key);
            setLabel("");
            setBudget(10000);
            fetchKeys();
        } catch (e) {
            console.error(e);
            alert("Failed to create key");
        } finally {
            setIsSubmitting(false);
        }
    };

    const revoke = async (id: number) => {
        if (confirm("Revoke this key? It will immediately stop working.")) {
            await api.revokeKey(id);
            fetchKeys();
        }
    };

    return (
        <div className="mx-auto max-w-7xl page-enter flex gap-8">

            {/* LEFT COLUMN: Keys List */}
            <div className="flex-1">
                <div className="mb-10">
                    <h1 className="text-3xl font-black tracking-tight">API Keys</h1>
                    <p className="text-xs font-mono mt-2 uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Manage your secret keys and token budgets.</p>
                </div>

                {newKey && (
                    <div className="mb-8 p-5 rounded-lg relative overflow-hidden"
                        style={{ border: '1px solid var(--green)', background: 'rgba(0, 255, 157, 0.05)' }}>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-2 h-2 rounded-full" style={{ background: 'var(--green)', boxShadow: '0 0 8px var(--green)' }}></div>
                            <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: 'var(--green)' }}>API KEY CREATED SUCCESSFULLY</span>
                        </div>

                        <div className="flex items-center justify-between p-4 rounded bg-[#0a0a0a]" style={{ border: '1px solid #222' }}>
                            <code className="text-sm font-mono text-[#f4f4f4] break-all">{newKey}</code>
                            <button onClick={() => { navigator.clipboard.writeText(newKey); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                                className="ml-4 p-2 transition-colors hover:text-white" style={{ color: 'var(--muted)' }}>
                                {copied ? '✓' : '⎘'}
                            </button>
                        </div>

                        <p className="text-[10px] uppercase font-bold mt-4" style={{ color: 'var(--yellow)' }}>
                            ⚠️ COPY NOW — THIS WILL NOT BE SHOWN AGAIN
                        </p>
                    </div>
                )}

                {loading ? (
                    <div className="flex h-32 items-center justify-center">
                        <span className="text-xs font-mono animate-pulse" style={{ color: 'var(--red)' }}>LOADING_DATA...</span>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <h3 className="text-[10px] font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>ACTIVE KEYS</h3>
                        {keys.map((k) => (
                            <div key={k.id} className="rounded-lg p-5 flex items-center justify-between"
                                style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-2 h-2 rounded-full" style={{
                                            background: k.status === 'active' ? 'var(--green)' : 'var(--red)',
                                            boxShadow: `0 0 8px ${k.status === 'active' ? 'var(--green)' : 'var(--red)'}`
                                        }}></div>
                                        <h3 className="text-lg font-bold" style={{ color: k.status === 'active' ? '#f4f4f4' : 'var(--muted)', textDecoration: k.status === 'active' ? 'none' : 'line-through' }}>
                                            {k.label}
                                        </h3>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs font-mono">
                                        <span style={{ color: 'var(--yellow)' }}>{k.used_tokens.toLocaleString()} / {k.max_budget_tokens.toLocaleString()} tokens</span>
                                        <span style={{ color: '#444' }}>•</span>
                                        <span style={{ color: 'var(--muted)' }}>Created {new Date(k.created_at).toLocaleDateString()}</span>
                                    </div>
                                </div>

                                {k.status === 'active' ? (
                                    <button onClick={() => revoke(k.id)}
                                        className="px-4 py-2 text-[10px] font-bold rounded uppercase tracking-widest transition-all hover:bg-[var(--red-dim)]"
                                        style={{ color: 'var(--red)', border: '1px solid rgba(255, 51, 68, 0.3)' }}>
                                        Revoke
                                    </button>
                                ) : (
                                    <span className="text-[10px] italic uppercase tracking-widest" style={{ color: 'var(--muted)' }}>INACTIVE</span>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* RIGHT COLUMN: Create New */}
            <div className="w-[340px] shrink-0">
                <div className="sticky top-10 rounded-lg p-6" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                    <h2 className="text-lg font-bold mb-6">Create New Key</h2>

                    <form className="space-y-5" onSubmit={create}>
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>Key Label</label>
                            <input type="text" value={label} onChange={e => setLabel(e.target.value)} required placeholder="e.g. Mobile App Beta"
                                className="w-full bg-[#0a0a0a] rounded p-3 text-sm font-mono outline-none focus:border-[var(--red)] transition-colors"
                                style={{ border: '1px solid var(--border)' }} />
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>Token Budget</label>
                            <input type="number" value={budget} onChange={e => setBudget(Number(e.target.value))} min={100} required
                                className="w-full bg-[#0a0a0a] rounded p-3 text-sm font-mono outline-none focus:border-[var(--red)] transition-colors"
                                style={{ border: '1px solid var(--border)' }} />
                            <p className="text-[10px] mt-2 italic" style={{ color: 'var(--muted)' }}>Limits usage for this specific key. Recommended: 5,000+</p>
                        </div>

                        <button type="submit" disabled={isSubmitting}
                            className="w-full py-4 rounded font-bold uppercase tracking-widest text-xs transition-transform active:scale-95 flex items-center justify-center gap-2"
                            style={{ background: 'var(--red)', color: '#fff' }}>
                            {isSubmitting ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin block"></span> : (
                                <><span>⊕</span> Generate Key</>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 flex gap-3 text-[10px]" style={{ borderTop: '1px solid var(--border)', color: 'var(--muted)' }}>
                        <span className="text-base leading-none"> shield </span>
                        <p>Generated keys use AES-256 encryption. Keep them secure.</p>
                    </div>
                </div>
            </div>

        </div>
    );
}
