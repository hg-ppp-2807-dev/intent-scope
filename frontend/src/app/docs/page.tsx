import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Docs — IntentScope",
    description: "Official documentation for the IntentScope gateway.",
};

export default function DocsPage() {
    return (
        <div className="min-h-screen flex flex-col bg-[#0e0e0e] text-[#e8e4df] page-enter">
            <nav className="border-b border-white/5 p-6 lg:px-12 flex justify-between items-center">
                <Link href="/" className="text-xl font-bold tracking-tight" style={{ color: '#e8e4df' }}>
                    Intent<span style={{ color: "var(--red)" }}>Scope</span>
                </Link>
                <Link href="/" className="text-sm font-bold text-[var(--muted)] hover:text-white transition-colors">
                    ← Back
                </Link>
            </nav>

            <main className="flex-1 w-full max-w-4xl mx-auto p-8 py-20">
                <h1 className="text-5xl font-bold mb-6 tracking-tight">Documentation</h1>
                <p className="text-xl text-[var(--muted)] leading-relaxed mb-12">
                    Everything you need to integrate IntentScope into your AI infrastructure.
                </p>

                <div className="rounded-xl border border-white/10 bg-[#111] p-8 mb-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-[80px] pointer-events-none" />
                    <h2 className="text-2xl font-bold mb-4 relative z-10">1. Generate an API Key</h2>
                    <p className="text-[var(--muted)] mb-6 relative z-10">Sign in to your dashboard and generate a virtual key with a set budget.</p>

                    <h2 className="text-2xl font-bold mb-4 relative z-10">2. Change your Base URL</h2>
                    <p className="text-[var(--muted)] mb-6 relative z-10">
                        Keep using the official OpenAI or Anthropic SDKs. Just point the base URL to our gateway proxy.
                    </p>

                    <div className="bg-[#0a0a0a] border border-white/5 rounded-lg p-5 font-mono text-sm overflow-x-auto relative z-10 whitespace-pre">
                        {`import { OpenAI } from "openai";

const client = new OpenAI({
  apiKey: "isk_live_9a8b...", // Your IntentScope Virtual Key
  baseURL: "https://intentscope-api.onrender.com/v1"
});

const response = await client.chat.completions.create({
  model: "auto", // IntentScope will route this
  messages: [{ role: "user", content: "Hello!" }]
});`}
                    </div>
                </div>

            </main>
        </div>
    );
}
