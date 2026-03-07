import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Features — IntentScope",
    description: "Explore the enterprise features of IntentScope.",
};

export default function FeaturesPage() {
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

            <main className="flex-1 w-full max-w-5xl mx-auto p-8 py-20">
                <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest mb-8 text-[var(--red)] border border-[rgba(232,65,66,0.2)] bg-[var(--red-dim)]">
                    Core Capabilities
                </div>
                <h1 className="text-5xl font-bold mb-8 tracking-tight">Enterprise Features</h1>
                <p className="text-xl text-[var(--muted)] leading-relaxed mb-16 max-w-3xl">
                    IntentScope provides a comprehensive suite of tools to manage, secure, and monitor your large language model traffic at scale.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Feature 1 */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                            <span className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-[var(--red)]">🧠</span>
                            Intent Analysis
                        </h3>
                        <p className="text-[var(--muted)] leading-relaxed">
                            Every request payload is parsed and classified before it reaches the upstream provider. Avoid sending simple factual questions to expensive reasoning models, and automatically detect prompt injection patterns.
                        </p>
                    </div>
                    {/* Feature 2 */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                            <span className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-[var(--yellow)]">🔀</span>
                            Smart Routing
                        </h3>
                        <p className="text-[var(--muted)] leading-relaxed">
                            Define fallback chains and load balancing strategies across multiple providers. If a region goes down or you hit a rate limit, traffic seamlessly shifts to secondary models.
                        </p>
                    </div>
                    {/* Feature 3 */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                            <span className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-[var(--green)]">💰</span>
                            Budget Control
                        </h3>
                        <p className="text-[var(--muted)] leading-relaxed">
                            Never get a surprise bill. Issue virtual API keys to individual clients or developers with hard-capped token limits. Once the budget exhausts, the gateway safely terminates the connection.
                        </p>
                    </div>
                    {/* Feature 4 */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                            <span className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-[var(--red)]">🔑</span>
                            Access Management
                        </h3>
                        <p className="text-[var(--muted)] leading-relaxed">
                            Abstract away your real OpenAI or Anthropic keys. Generate thousands of scoped virtual keys natively through the dashboard and rotate them instantly without changing env vars.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
