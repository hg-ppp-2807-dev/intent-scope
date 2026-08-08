"use client";

import { useEffect, useState } from "react";
import { useApi } from "@/lib/api";

const MODELS = [
    // OpenRouter free tier (no API cost, recommended)
    { value: "openrouter/google/gemma-2-9b-it:free",              label: "Gemma 2 9B · OpenRouter Free" },
    { value: "openrouter/meta-llama/llama-3.1-8b-instruct:free",  label: "Llama 3.1 8B · OpenRouter Free" },
    { value: "openrouter/deepseek/deepseek-r1:free",              label: "DeepSeek R1 · OpenRouter Free" },
    { value: "openrouter/qwen/qwen3-8b:free",                     label: "Qwen3 8B · OpenRouter Free" },
    // Mistral (requires MISTRAL_API_KEY)
    { value: "mistral/mistral-small-latest", label: "Mistral Small · Mistral AI" },
    { value: "mistral/mistral-large-latest", label: "Mistral Large · Mistral AI" },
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
        <div className="mx-auto max-w-5xl page-enter">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <div className="text-[10px] font-bold tracking-widest uppercase mb-1" style={{ color: 'var(--muted)' }}>SYSTEM CONFIGURATION</div>
                    <h1 className="text-3xl font-black tracking-tight">System Logs & Control</h1>
                </div>
                {saved && (
                    <span className="text-[10px] font-mono tracking-widest px-3 py-1 bg-[var(--green-dim)] text-[var(--green)] border border-[var(--green)]">
                        + SYS_UPDATED
                    </span>
                )}
            </div>

            <div className="rounded-lg p-0" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                {/* Model */}
                <div className="flex items-center justify-between p-6" style={{ borderBottom: '1px solid var(--border)' }}>
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest">Default Fallback Node</h3>
                        <p className="text-xs mt-1 font-mono uppercase" style={{ color: 'var(--muted)' }}>Fallback trajectory when intent classification fails</p>
                    </div>
                    <select
                        className="bg-[#0a0a0a] rounded px-4 py-3 text-xs font-mono outline-none min-w-[260px] cursor-pointer"
                        style={{ border: '1px solid var(--border)', color: 'var(--yellow)' }}
                        value={s.default_model}
                        onChange={e => { setS({ ...s, default_model: e.target.value }); save({ default_model: e.target.value }); }}
                    >
                        {MODELS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                    </select>
                </div>

                {/* Budget */}
                <div className="flex items-center justify-between p-6" style={{ borderBottom: '1px solid var(--border)' }}>
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest">Strict Budget Enforcement</h3>
                        <p className="text-xs mt-1 font-mono uppercase" style={{ color: 'var(--muted)' }}>Hard termination on max token exhaust</p>
                    </div>
                    <button
                        onClick={() => { const v = !s.strict_budget; setS({ ...s, strict_budget: v }); save({ strict_budget: v }); }}
                        className="w-12 h-6 rounded flex items-center px-1 transition-colors"
                        style={{ background: s.strict_budget ? 'var(--red-dim)' : 'transparent', border: `1px solid ${s.strict_budget ? 'var(--red)' : 'var(--border)'}` }}
                    >
                        <div className="w-4 h-4 rounded-sm transition-all" style={{ background: s.strict_budget ? 'var(--red)' : '#333', transform: `translateX(${s.strict_budget ? '22px' : '0'})` }}></div>
                    </button>
                </div>

                {/* Purge */}
                <div className="flex items-center justify-between p-6">
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest">Auto-Purge Telemetry</h3>
                        <p className="text-xs mt-1 font-mono uppercase" style={{ color: 'var(--muted)' }}>Erase classified sensitive data after 24h T-minus</p>
                    </div>
                    <button
                        onClick={() => { const v = !s.auto_purge_sensitive; setS({ ...s, auto_purge_sensitive: v }); save({ auto_purge_sensitive: v }); }}
                        className="w-12 h-6 rounded flex items-center px-1 transition-colors"
                        style={{ background: s.auto_purge_sensitive ? 'var(--red-dim)' : 'transparent', border: `1px solid ${s.auto_purge_sensitive ? 'var(--red)' : 'var(--border)'}` }}
                    >
                        <div className="w-4 h-4 rounded-sm transition-all" style={{ background: s.auto_purge_sensitive ? 'var(--red)' : '#333', transform: `translateX(${s.auto_purge_sensitive ? '22px' : '0'})` }}></div>
                    </button>
                </div>
            </div>

            {/* Active config */}
            <div className="mt-6 rounded-lg p-5 flex items-center justify-between" style={{ background: '#110d0d', border: '1px solid var(--border)' }}>
                <span className="text-[10px] font-bold uppercase tracking-widest flex gap-2 items-center" style={{ color: 'var(--muted)' }}>
                    <span className="w-1.5 h-1.5 bg-[var(--green)]"></span>
                    ACTIVE_SYS_STATE
                </span>
                <div className="flex gap-8 font-mono text-[10px] uppercase tracking-widest">
                    <div>
                        <span style={{ color: 'var(--muted)' }}>NODE: </span>
                        <span style={{ color: 'var(--yellow)' }}>{s.default_model.split('/').pop()}</span>
                    </div>
                    <div>
                        <span style={{ color: 'var(--muted)' }}>LIMITER: </span>
                        <span style={{ color: s.strict_budget ? 'var(--red)' : 'var(--muted)' }}>{s.strict_budget ? 'ENGAGED' : 'STANDBY'}</span>
                    </div>
                    <div>
                        <span style={{ color: 'var(--muted)' }}>PURGE: </span>
                        <span style={{ color: s.auto_purge_sensitive ? 'var(--red)' : 'var(--muted)' }}>{s.auto_purge_sensitive ? 'ACTIVE' : 'DISABLED'}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
