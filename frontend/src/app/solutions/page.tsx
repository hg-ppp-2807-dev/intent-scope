import Link from "next/link";

export default function SolutionsPage() {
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
                <h1 className="text-5xl font-bold mb-6 tracking-tight">Solutions</h1>
                <p className="text-xl text-[var(--muted)] leading-relaxed mb-12">
                    Discover how companies use IntentScope to optimize their AI.
                </p>

                <div className="space-y-6">
                    <div className="p-8 rounded-xl border border-white/5 bg-[#141414]">
                        <h2 className="text-2xl font-bold mb-2">SaaS Applications</h2>
                        <p className="text-[var(--muted)]">Give every tenant or user in your platform their own virtual API key to strictly enforce individual token limits.</p>
                    </div>
                    <div className="p-8 rounded-xl border border-white/5 bg-[#141414]">
                        <h2 className="text-2xl font-bold mb-2">Cost Optimization</h2>
                        <p className="text-[var(--muted)]">Stop sending simple formatting tasks to expensive frontier models. Automatically route basic intents to open-source models.</p>
                    </div>
                    <div className="p-8 rounded-xl border border-white/5 bg-[#141414]">
                        <h2 className="text-2xl font-bold mb-2">Red Teaming & Security</h2>
                        <p className="text-[var(--muted)]">The classification layer automatically detects prompt injection attempts and PII leaks before sending data to third parties.</p>
                    </div>
                </div>
            </main>
        </div>
    );
}
