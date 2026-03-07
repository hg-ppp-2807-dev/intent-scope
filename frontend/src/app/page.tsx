"use client";

import { SignInButton, useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const { isSignedIn } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0e0e0e' }}>
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0e0e0e]/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-xl font-bold tracking-tight" style={{ color: '#e8e4df' }}>
            Intent<span style={{ color: "var(--red)" }}>Scope</span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: 'var(--muted)' }}>
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#solutions" className="hover:text-white transition-colors">Solutions</Link>
          <Link href="#docs" className="hover:text-white transition-colors">Documentation</Link>
          <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
        </div>

        <div className="flex items-center gap-4">
          {!mounted ? (
            <div className="w-24 h-10 animate-pulse bg-white/5 rounded-lg"></div>
          ) : !isSignedIn ? (
            <>
              <SignInButton mode="modal">
                <button className="hidden md:block text-sm font-bold text-white hover:text-gray-300 transition-colors">
                  Sign In
                </button>
              </SignInButton>
              <SignInButton mode="modal">
                <button className="rounded-lg px-5 py-2.5 text-xs font-bold uppercase tracking-widest shadow-lg transition-all hover:bg-red-600 active:scale-[0.98]" style={{ background: 'var(--red)', color: '#fff', boxShadow: '0 4px 14px rgba(232,65,66,0.25)' }}>
                  Get Started
                </button>
              </SignInButton>
            </>
          ) : (
            <Link href="/dashboard" className="rounded-lg px-5 py-2.5 text-xs font-bold uppercase tracking-widest shadow-lg transition-all hover:bg-red-600 active:scale-[0.98]" style={{ background: 'var(--red)', color: '#fff', boxShadow: '0 4px 14px rgba(232,65,66,0.25)' }}>
              Dashboard
            </Link>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 relative flex flex-col items-center overflow-hidden pt-32">
        {/* Ambient glows */}
        <div className="pointer-events-none absolute top-20 left-1/4 h-[500px] w-[500px] rounded-full blur-[140px]" style={{ background: 'rgba(232, 65, 66, 0.08)' }} />
        <div className="pointer-events-none absolute bottom-40 right-1/4 h-[400px] w-[400px] rounded-full blur-[120px]" style={{ background: 'rgba(245, 166, 35, 0.06)' }} />

        {/* Grid pattern overlay */}
        <div className="pointer-events-none absolute inset-0 z-0" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        {/* Hero Section */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center pt-16 pb-24 page-enter">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest mb-10" style={{ background: 'var(--red-dim)', color: 'var(--red)', border: '1px solid rgba(232,65,66,0.2)' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--red)' }}></span>
            In Development
          </div>

          <h1 className="text-6xl font-bold tracking-tight md:text-8xl mb-6" style={{ color: '#e8e4df' }}>
            Intent<span style={{ color: 'var(--red)' }}>Scope</span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg md:text-xl leading-relaxed mb-10" style={{ color: 'var(--muted)' }}>
            The intelligent LLM gateway that reads your prompts before routing them.
            Intent analysis · smart model selection · budget enforcement — all in one API.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-14">
            {[
              { text: "INTENT ANALYSIS", color: "var(--red)" },
              { text: "MODEL ROUTING", color: "var(--yellow)" },
              { text: "BUDGET CONTROL", color: "var(--green)" },
              { text: "API KEYS", color: "var(--red)" },
              { text: "ANALYTICS", color: "var(--yellow)" },
            ].map((f) => (
              <span key={f.text} className="text-[10px] md:text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full" style={{ color: f.color }}>
                {f.text}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4">
            {!mounted ? (
              <div className="w-40 h-14 bg-white/5 rounded-xl animate-pulse"></div>
            ) : !isSignedIn ? (
              <SignInButton mode="modal">
                <button className="rounded-xl px-8 py-4 text-sm font-bold uppercase tracking-widest shadow-lg transition-all hover:shadow-xl hover:bg-red-600 active:scale-[0.98]" style={{ background: 'var(--red)', color: '#fff', boxShadow: '0 8px 30px rgba(232,65,66,0.25)' }}>
                  Get Started
                </button>
              </SignInButton>
            ) : (
              <Link href="/dashboard" className="rounded-xl px-8 py-4 text-sm font-bold uppercase tracking-widest shadow-lg transition-all hover:shadow-xl hover:bg-red-600 active:scale-[0.98]" style={{ background: 'var(--red)', color: '#fff', boxShadow: '0 8px 30px rgba(232,65,66,0.25)' }}>
                Open Dashboard
              </Link>
            )}

            <a
              href="https://github.com/hg-ppp-2807-dev/intent-scope.git"
              target="_blank" rel="noopener noreferrer"
              className="rounded-xl px-8 py-4 text-sm font-bold uppercase tracking-widest transition-all hover:bg-white/5"
              style={{ border: '1px solid #333', color: 'var(--muted)' }}
            >
              View Docs
            </a>
          </div>
        </div>

        {/* Features Grid */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-24 border-t border-white/5">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Enterprise-grade LLM Orchestration</h2>
            <p className="text-[var(--muted)] text-lg">Everything you need to scale your AI infrastructure securely.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={
                <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
              title="Intent Analysis"
              desc="Automatically categorize user requests to determine the optimal model for the task."
            />
            <FeatureCard
              icon={
                <svg className="w-5 h-5 text-[#e8e4df]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              }
              title="Smart Routing"
              desc="Route complex tasks to GPT-4 and simple ones to Llama-3 to optimize for cost and speed."
            />
            <FeatureCard
              icon={
                <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="Budget Control"
              desc="Set hard limits on spend per API key, project, or user to prevent unexpected billing spikes."
            />
            <FeatureCard
              icon={
                <svg className="w-5 h-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
              title="Analytics"
              desc="Deep visibility into latency, token usage, and performance across all integrated providers."
            />
          </div>
        </div>

        {/* Split Section / Unified Control Plane */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-32">
          <div className="rounded-3xl border border-white/5 bg-white/[0.02] p-8 md:p-12 lg:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Unified Control Plane</h2>
                <p className="text-[var(--muted)] text-lg mb-8 leading-relaxed max-w-lg">
                  One API to rule them all. Switch providers, adjust latency preferences, and monitor costs without changing a single line of application code.
                </p>
                <ul className="space-y-5">
                  <CheckListItem text="Support for OpenAI, Anthropic, Mistral, and more" />
                  <CheckListItem text="Automatic failover to secondary regions" />
                  <CheckListItem text="PII redacting and prompt security" />
                </ul>
              </div>
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#111] shadow-2xl flex items-center justify-center">
                {/* 
                  We use an error handler to show a placeholder 
                  if the user hasn't added dashboard-preview.png yet 
                */}
                <img
                  src="/dashboard-preview.png"
                  alt="IntentScope Dashboard Preview"
                  className="w-full h-auto object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/800x600/1a1a1a/444444?font=inter&text=Add+dashboard-preview.png\\nin+frontend/public/'
                  }}
                />
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="w-full border-t border-white/5 bg-[#0a0a0a] py-16 text-sm relative z-10">
        <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="text-xl font-bold tracking-tight inline-block mb-4" style={{ color: '#e8e4df' }}>
              Intent<span style={{ color: "var(--red)" }}>Scope</span>
            </Link>
            <p className="text-[var(--muted)] leading-relaxed mb-6 pe-4">
              The next generation LLM gateway for engineering teams who care about performance, cost, and reliability. Scale your AI infrastructure with confidence.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[var(--muted)] hover:text-white hover:bg-white/10 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[var(--muted)] hover:text-white hover:bg-white/10 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Product</h3>
            <ul className="space-y-4 text-[var(--muted)]">
              <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="#security" className="hover:text-white transition-colors">Security</Link></li>
              <li><Link href="#enterprise" className="hover:text-white transition-colors">Enterprise</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Resources</h3>
            <ul className="space-y-4 text-[var(--muted)]">
              <li><Link href="#docs" className="hover:text-white transition-colors">Documentation</Link></li>
              <li><Link href="#api" className="hover:text-white transition-colors">API Reference</Link></li>
              <li><Link href="#blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="#community" className="hover:text-white transition-colors">Community</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Connect</h3>
            <ul className="space-y-4 text-[var(--muted)]">
              <li><a href="https://github.com/hg-ppp-2807-dev/intent-scope" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a></li>
              <li><Link href="#discord" className="hover:text-white transition-colors">Discord</Link></li>
              <li><Link href="#linkedin" className="hover:text-white transition-colors">LinkedIn</Link></li>
              <li><Link href="#support" className="hover:text-white transition-colors">Email Support</Link></li>
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] font-medium text-[var(--muted)]">
          <div>
            © 2024 IntentScope Inc. All rights reserved.
            <span className="mx-4">|</span>
            <Link href="#privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span className="mx-4">|</span>
            <Link href="#terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
          <div className="flex items-center gap-2 uppercase tracking-widest font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            ALL SYSTEMS OPERATIONAL
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="rounded-2xl border border-white/5 bg-[#141414] p-6 hover:bg-[#1a1a1a] transition-all group">
      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
      <p className="text-sm text-[var(--muted)] leading-relaxed">{desc}</p>
    </div>
  );
}

function CheckListItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <div className="mt-1 flex-shrink-0">
        <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <span className="text-white font-medium">{text}</span>
    </li>
  );
}
