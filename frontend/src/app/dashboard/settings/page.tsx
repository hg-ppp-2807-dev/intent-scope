"use client";

import { useEffect, useState } from "react";
import { useApi } from "@/lib/api";

const MODELS = [
    { value: "openrouter/google/gemma-2-9b-it:free", label: "⭐ Gemma 2 9B (Free)" },
    { value: "openrouter/meta-llama/llama-3.1-8b-instruct:free", label: "⭐ Llama 3.1 8B (Free)" },
    { value: "openrouter/mistralai/mistral-7b-instruct:free", label: "⭐ Mistral 7B (Free)" },
    { value: "mistral/mistral-small-latest", label: "Mistral Small (API Key)" },
    { value: "mistral/mistral-large-latest", label: "Mistral Large (API Key)" },
    { value: "ollama/llama3.2", label: "Ollama · Llama 3.2 (Local)" },
];

export default function SettingsPage() {
    const api = useApi();
    const [s, setS] = useState({ default_model: "mistral/mistral-small-latest", strict_budget: true, auto_purge_sensitive: false });
    const [loading, setLoading] = useState(true);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        api.getSettings().then(setS).catch(console.error).finally(() => setLoading(false));
    }, []);

    const save = async (patch: Partial<typeof s>) => {
        const updated = await api.updateSettings(patch);
        setS(updated);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    if (loading) return (
        <div className="flex h-48 items-center justify-center">
            <div className="w-6 h-6 rounded-full animate-spin" style={{ border: '2px solid var(--red)', borderTopColor: 'transparent' }}></div>
        </div>
    );

    return (
        <div className="mx-auto max-w-4xl page-enter">
            <div className="flex items-center justify-between mb-10">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                    <p className="text-sm mt-2" style={{ color: 'var(--muted)' }}>Configure gateway behaviour.</p>
                </div>
                {saved && (
                    <span className="text-xs font-bold px-4 py-2 rounded-full" style={{ background: 'var(--green-dim)', color: 'var(--green)' }}>✓ Saved</span>
                )}
            </div>

            <div className="rounded-xl p-7 space-y-0" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                {/* Model */}
                <div className="flex items-center justify-between py-6" style={{ borderBottom: '1px solid var(--border)' }}>
                    <div>
                        <h3 className="font-semibold">Default Model</h3>
                        <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>Fallback when intent is ambiguous. Complex tasks auto-upgrade.</p>
                    </div>
                    <select
                        className="rounded-lg px-4 py-2.5 text-sm outline-none min-w-[220px] cursor-pointer"
                        style={{ background: '#0e0e0e', border: '1px solid var(--border)', color: 'var(--foreground)' }}
                        value={s.default_model}
                        onChange={e => { setS({ ...s, default_model: e.target.value }); save({ default_model: e.target.value }); }}
                    >
                        {MODELS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                    </select>
                </div>

                {/* Budget */}
                <div className="flex items-center justify-between py-6" style={{ borderBottom: '1px solid var(--border)' }}>
                    <div>
                        <h3 className="font-semibold">Strict Budget</h3>
                        <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>Block requests when projected cost exceeds remaining budget.</p>
                    </div>
                    <button
                        onClick={() => { const v = !s.strict_budget; setS({ ...s, strict_budget: v }); save({ strict_budget: v }); }}
                        className="w-12 h-7 rounded-full relative transition-colors duration-200"
                        style={{ background: s.strict_budget ? 'var(--green)' : '#333' }}
                    >
                        <div className="w-5 h-5 rounded-full bg-white absolute top-1 transition-all duration-200" style={{ left: s.strict_budget ? '26px' : '4px' }}></div>
                    </button>
                </div>

                {/* Purge */}
                <div className="flex items-center justify-between py-6">
                    <div>
                        <h3 className="font-semibold">Auto-Purge Sensitive</h3>
                        <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>Remove logs flagged as sensitive after 24h.</p>
                    </div>
                    <button
                        onClick={() => { const v = !s.auto_purge_sensitive; setS({ ...s, auto_purge_sensitive: v }); save({ auto_purge_sensitive: v }); }}
                        className="w-12 h-7 rounded-full relative transition-colors duration-200"
                        style={{ background: s.auto_purge_sensitive ? 'var(--green)' : '#333' }}
                    >
                        <div className="w-5 h-5 rounded-full bg-white absolute top-1 transition-all duration-200" style={{ left: s.auto_purge_sensitive ? '26px' : '4px' }}></div>
                    </button>
                </div>
            </div>

            {/* Active config */}
            <div className="mt-6 rounded-xl p-5" style={{ background: '#131313', border: '1px solid var(--border)' }}>
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Active Config</span>
                <div className="mt-3 flex gap-8 font-mono text-xs">
                    <div>
                        <span className="block mb-1" style={{ color: 'var(--muted)' }}>model</span>
                        <span style={{ color: 'var(--yellow)' }}>{s.default_model}</span>
                    </div>
                    <div>
                        <span className="block mb-1" style={{ color: 'var(--muted)' }}>budget</span>
                        <span style={{ color: s.strict_budget ? 'var(--green)' : 'var(--red)' }}>{s.strict_budget ? 'STRICT' : 'PERMISSIVE'}</span>
                    </div>
                    <div>
                        <span className="block mb-1" style={{ color: 'var(--muted)' }}>purge</span>
                        <span style={{ color: s.auto_purge_sensitive ? 'var(--green)' : 'var(--muted)' }}>{s.auto_purge_sensitive ? 'ON' : 'OFF'}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
