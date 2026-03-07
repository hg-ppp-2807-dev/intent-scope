import Link from "next/link";

export default function PrivacyPage() {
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

            <main className="flex-1 w-full max-w-3xl mx-auto p-8 py-20">
                <h1 className="text-4xl font-bold mb-8 tracking-tight">Privacy Policy</h1>
                <div className="text-[var(--muted)] space-y-6 leading-relaxed">
                    <p>Last updated: March 2026</p>
                    <h2 className="text-xl font-bold text-white mt-8 mb-4">1. Data We Collect</h2>
                    <p>IntentScope acts as an API gateway. As part of our service, we temporarily process and analyze the payload of requests passing through our infrastructure to perform intent classification and cost estimation.</p>

                    <h2 className="text-xl font-bold text-white mt-8 mb-4">2. Auto-Purge of Telemetry</h2>
                    <p>By default, if the Auto-Purge telemetry feature is active in your dashboard, IntentScope automatically erases all logs and prompts containing Personally Identifiable Information (PII) or classified sensitive data within 24 hours.</p>

                    <h2 className="text-xl font-bold text-white mt-8 mb-4">3. Third-Party LLM Providers</h2>
                    <p>Prompts are securely forwarded to the upstream LLM providers (Mistral, OpenAI, Anthropic) you have selected. You are subject to the privacy agreements of those respective companies.</p>
                </div>
            </main>
        </div>
    );
}
