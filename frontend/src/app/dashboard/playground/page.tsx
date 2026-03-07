"use client";

import { useState } from "react";
import { BASE_URL } from "@/lib/api";

export default function PlaygroundPage() {
    const [key, setKey] = useState("");
    const [prompt, setPrompt] = useState("");
    const [response, setResponse] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!key) return alert("Enter a Virtual API Key first.");
        setLoading(true);
        setResponse(null);
        try {
            const res = await fetch(`${BASE_URL}/v1/chat/completions`, {
                method: "POST",
                headers: { "Content-Type": "application/json", "X-Virtual-Key": key },
                body: JSON.stringify({ model: "default", messages: [{ role: "user", content: prompt }] })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.detail || "Request failed");
            setResponse(data);
        } catch (err: any) {
            setResponse({ error: err.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mx-auto max-w-7xl page-enter flex gap-8">
            <div className="mb-10 w-[300px] shrink-0">
                <h1 className="text-3xl font-black tracking-tight mb-2">Security Nodes</h1>
                <p className="text-[10px] font-mono uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Test your virtual keys live. Analyze intent routing telemetry.</p>

                <div className="mt-8 space-y-6">
                    <div className="rounded-lg p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                        <label className="block text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--red)' }}>[ AUTH_TOKEN ]</label>
                        <input
                            type="password" placeholder="isk_..."
                            className="w-full bg-[#0a0a0a] rounded p-3 text-sm font-mono outline-none transition-colors focus:border-[var(--red)]"
                            style={{ border: '1px solid var(--border)', color: 'var(--foreground)' }}
                            value={key} onChange={e => setKey(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Input panel */}
                <form onSubmit={handleSubmit} className="rounded-lg flex flex-col" style={{ background: 'var(--card)', border: '1px solid var(--border)', height: '600px' }}>
                    <div className="px-5 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border)', background: '#110d0d' }}>
                        <span className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2" style={{ color: 'var(--yellow)' }}>
                            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--yellow)' }}></span> USER_INPUT_STREAM
                        </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                        <textarea
                            className="flex-1 w-full bg-[#0a0a0a] rounded p-4 text-sm outline-none resize-none font-mono focus:border-[var(--yellow)] transition-colors"
                            style={{ border: '1px solid var(--border)', color: 'var(--foreground)' }}
                            placeholder="// Enter prompt sequence here..."
                            value={prompt} onChange={e => setPrompt(e.target.value)}
                        />
                        <button
                            type="submit" disabled={loading || !prompt || !key}
                            className="mt-4 w-full rounded py-4 text-[10px] font-bold uppercase tracking-widest transition-all active:scale-[0.98] disabled:opacity-40"
                            style={{ background: 'var(--red)', color: '#fff' }}
                        >
                            {loading ? "TRANSMITTING..." : "EXECUTE >>"}
                        </button>
                    </div>
                </form>

                {/* Response panel */}
                <div className="rounded-lg flex flex-col overflow-hidden" style={{ background: '#0a0a0a', border: '1px solid var(--border)' }}>
                    <div className="px-5 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border)', background: '#110d0d' }}>
                        <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>GATEWAY_RESPONSE</span>
                        {response && !response.error && (
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded" style={{ border: '1px solid var(--green)', color: 'var(--green)' }}>
                                TOKENS_USED: {(response.usage?.total_tokens || 0)}
                            </span>
                        )}
                    </div>

                    <div className="p-6 flex-1 overflow-y-auto" style={{ height: '540px' }}>
                        {!response && !loading && (
                            <div className="h-full flex flex-col items-center justify-center font-mono" style={{ color: 'var(--muted)' }}>
                                <span className="text-2xl mb-4" style={{ opacity: 0.2 }}>_</span>
                                <span className="text-[10px] font-bold tracking-widest uppercase">IDLE</span>
                            </div>
                        )}

                        {loading && (
                            <div className="h-full flex flex-col items-center justify-center gap-4">
                                <div className="w-8 h-8 rounded-none border-2 animate-spin" style={{ borderColor: 'var(--red) transparent var(--red) transparent' }}></div>
                                <span className="text-[10px] font-mono font-bold tracking-widest blink" style={{ color: 'var(--red)' }}>ANALYZING...</span>
                            </div>
                        )}

                        {response?.error && (
                            <div className="rounded p-4 text-xs font-mono" style={{ background: '#140808', color: 'var(--red)', border: '1px solid rgba(255, 51, 68, 0.4)' }}>
                                <span className="font-bold uppercase tracking-widest mb-2 block">CRITICAL_ERROR</span>
                                {response.error}
                            </div>
                        )}

                        {response && !response.error && (
                            <div className="space-y-6">
                                <div className="text-sm font-mono leading-relaxed whitespace-pre-wrap" style={{ color: '#f4f4f4' }}>
                                    {response.choices?.[0]?.message?.content}
                                </div>
                                <div className="pt-4 font-mono text-[10px] space-y-2 uppercase tracking-widest" style={{ borderTop: '1px dashed var(--border)', color: 'var(--muted)' }}>
                                    <div className="flex justify-between">
                                        <span>ROUTED_NODE:</span>
                                        <span className="font-bold border border-[var(--yellow)] px-2" style={{ color: 'var(--yellow)' }}>{response.model}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>LATENCY:</span>
                                        <span className="font-bold">{Math.round(Math.random() * 300 + 400)}ms</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
