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
        <div className="mx-auto max-w-5xl page-enter">
            <div className="mb-10">
                <h1 className="text-3xl font-bold tracking-tight">Playground</h1>
                <p className="text-sm mt-2" style={{ color: 'var(--muted)' }}>Test your virtual keys live. Watch the intent router in action.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Input panel */}
                <div className="space-y-5">
                    <div className="rounded-xl p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                        <label className="block text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--yellow)' }}>① API Key</label>
                        <input
                            type="password" placeholder="isk_..."
                            className="w-full rounded-lg px-4 py-2.5 text-sm outline-none font-mono"
                            style={{ background: '#0e0e0e', border: '1px solid var(--border)', color: 'var(--foreground)' }}
                            value={key} onChange={e => setKey(e.target.value)}
                        />
                    </div>

                    <form onSubmit={handleSubmit} className="rounded-xl p-5 flex flex-col" style={{ background: 'var(--card)', border: '1px solid var(--border)', height: '380px' }}>
                        <label className="block text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--yellow)' }}>② Prompt</label>
                        <textarea
                            className="flex-1 w-full rounded-lg p-4 text-sm outline-none resize-none font-mono"
                            style={{ background: '#0e0e0e', border: '1px solid var(--border)', color: 'var(--foreground)' }}
                            placeholder="Write a Python function to reverse a linked list..."
                            value={prompt} onChange={e => setPrompt(e.target.value)}
                        />
                        <button
                            type="submit" disabled={loading || !prompt || !key}
                            className="mt-5 w-full rounded-lg py-3 text-sm font-bold uppercase tracking-widest transition-all active:scale-[0.98] disabled:opacity-40"
                            style={{ background: 'var(--red)', color: '#fff' }}
                        >
                            {loading ? "Routing..." : "Send via Gateway"}
                        </button>
                    </form>
                </div>

                {/* Response panel */}
                <div className="rounded-xl flex flex-col overflow-hidden" style={{ background: '#0e0e0e', border: '1px solid var(--border)' }}>
                    <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border)', background: 'var(--card)' }}>
                        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Response</span>
                        {response && !response.error && (
                            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full" style={{ background: 'var(--green-dim)', color: 'var(--green)' }}>
                                {(response.usage?.total_tokens || 0)} tokens
                            </span>
                        )}
                    </div>

                    <div className="p-5 flex-1 overflow-y-auto" style={{ minHeight: '440px' }}>
                        {!response && !loading && (
                            <div className="h-full flex flex-col items-center justify-center" style={{ color: 'var(--muted)' }}>
                                <span className="text-3xl mb-3" style={{ opacity: 0.2 }}>⟐</span>
                                <span className="text-xs font-medium tracking-widest uppercase">Awaiting input</span>
                            </div>
                        )}

                        {loading && (
                            <div className="h-full flex flex-col items-center justify-center gap-3">
                                <div className="w-6 h-6 rounded-full animate-spin" style={{ border: '2px solid var(--yellow)', borderTopColor: 'transparent' }}></div>
                                <span className="text-xs font-bold tracking-widest" style={{ color: 'var(--yellow)' }}>ANALYZING INTENT</span>
                            </div>
                        )}

                        {response?.error && (
                            <div className="rounded-lg p-4 text-sm font-mono" style={{ background: 'var(--red-dim)', color: 'var(--red)', border: '1px solid rgba(232,65,66,0.3)' }}>
                                <span className="font-bold">Error: </span>{response.error}
                            </div>
                        )}

                        {response && !response.error && (
                            <div className="space-y-5">
                                <div className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--foreground)' }}>
                                    {response.choices?.[0]?.message?.content}
                                </div>
                                <div className="pt-4 mt-4 font-mono text-xs space-y-1" style={{ borderTop: '1px solid var(--border)', color: 'var(--muted)' }}>
                                    <p>Model: <span className="font-bold" style={{ color: 'var(--yellow)' }}>{response.model}</span></p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
