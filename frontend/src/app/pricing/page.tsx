import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Pricing — IntentScope",
};

export default function PricingPage() {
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

            <main className="flex-1 w-full max-w-6xl mx-auto p-8 py-20">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold mb-6 tracking-tight">Simple, transparent pricing.</h1>
                    <p className="text-xl text-[var(--muted)]">Pay only for what passes through the gateway.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Free Tier */}
                    <div className="rounded-2xl border border-white/5 bg-[#141414] p-8 flex flex-col">
                        <h3 className="text-2xl font-bold mb-2">Developer</h3>
                        <p className="text-[var(--muted)] text-sm mb-6">Perfect for side projects and testing.</p>
                        <div className="text-4xl font-bold mb-8">$0<span className="text-[var(--muted)] text-base font-normal">/mo</span></div>
                        <ul className="space-y-4 mb-10 flex-1">
                            <li className="flex items-center gap-3 text-sm text-gray-300"><span className="text-[var(--red)]">✓</span> 10,000 requests / month</li>
                            <li className="flex items-center gap-3 text-sm text-gray-300"><span className="text-[var(--red)]">✓</span> 3 Virtual API Keys</li>
                            <li className="flex items-center gap-3 text-sm text-[var(--muted)]"><span className="text-[var(--muted)]">✓</span> 7-day log retention</li>
                        </ul>
                        <Link href="/sign-up" className="w-full py-3 rounded-lg text-center font-bold text-sm bg-white/5 hover:bg-white/10 transition-colors">Get Started</Link>
                    </div>

                    {/* Pro Tier (Popular) */}
                    <div className="rounded-2xl border border-[var(--red)] bg-[#1a1111] p-8 flex flex-col relative scale-[1.02] shadow-[0_0_40px_rgba(232,65,66,0.1)]">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--red)] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">Most Popular</div>
                        <h3 className="text-2xl font-bold mb-2">Startup</h3>
                        <p className="text-[var(--muted)] text-sm mb-6">For production applications.</p>
                        <div className="text-4xl font-bold mb-8">$49<span className="text-[var(--muted)] text-base font-normal">/mo</span></div>
                        <ul className="space-y-4 mb-10 flex-1">
                            <li className="flex items-center gap-3 text-sm text-gray-300"><span className="text-[var(--red)]">✓</span> 1M requests / month</li>
                            <li className="flex items-center gap-3 text-sm text-gray-300"><span className="text-[var(--red)]">✓</span> Unlimited Virtual API Keys</li>
                            <li className="flex items-center gap-3 text-sm text-gray-300"><span className="text-[var(--red)]">✓</span> Intent Analytics Engine</li>
                            <li className="flex items-center gap-3 text-sm text-gray-300"><span className="text-[var(--red)]">✓</span> 90-day log retention</li>
                        </ul>
                        <Link href="/sign-up" className="w-full py-3 rounded-lg text-center font-bold text-sm bg-[var(--red)] hover:bg-red-600 text-white shadow-lg transition-colors">Start Free Trial</Link>
                    </div>

                    {/* Enterprise */}
                    <div className="rounded-2xl border border-white/5 bg-[#141414] p-8 flex flex-col">
                        <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
                        <p className="text-[var(--muted)] text-sm mb-6">For large-scale deployments.</p>
                        <div className="text-4xl font-bold mb-8">Custom</div>
                        <ul className="space-y-4 mb-10 flex-1">
                            <li className="flex items-center gap-3 text-sm text-gray-300"><span className="text-[var(--red)]">✓</span> Unlimited requests</li>
                            <li className="flex items-center gap-3 text-sm text-gray-300"><span className="text-[var(--red)]">✓</span> Dedicated infrastructure</li>
                            <li className="flex items-center gap-3 text-sm text-gray-300"><span className="text-[var(--red)]">✓</span> SSO & RBAC</li>
                            <li className="flex items-center gap-3 text-sm text-gray-300"><span className="text-[var(--red)]">✓</span> Slack & Phone Support</li>
                        </ul>
                        <a href="mailto:support@intentscope.ai" className="w-full py-3 rounded-lg text-center font-bold text-sm bg-white/5 hover:bg-white/10 transition-colors">Contact Sales</a>
                    </div>
                </div>
            </main>
        </div>
    );
}
