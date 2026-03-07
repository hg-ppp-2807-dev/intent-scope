import Link from "next/link";

export default function TermsPage() {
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
                <h1 className="text-4xl font-bold mb-8 tracking-tight">Terms of Service</h1>
                <div className="text-[var(--muted)] space-y-6 leading-relaxed">
                    <p>Last updated: March 2026</p>
                    <h2 className="text-xl font-bold text-white mt-8 mb-4">1. Acceptance of Terms</h2>
                    <p>By accessing and using IntentScope, you agree to comply with and be bound by these Terms of Service. If you do not agree, please do not use our gateway services.</p>

                    <h2 className="text-xl font-bold text-white mt-8 mb-4">2. Usage Restrictions</h2>
                    <p>Customers are prohibited from using IntentScope to bypass upstream provider safety guidelines. All virtual API keys must be used in accordance with the limits configured in your dashboard.</p>

                    <h2 className="text-xl font-bold text-white mt-8 mb-4">3. SLA & Availability</h2>
                    <p>While we strive for 99.9% uptime for the gateway itself, we are not responsible for downtime originating from third-party LLM inference providers.</p>
                </div>
            </main>
        </div>
    );
}
