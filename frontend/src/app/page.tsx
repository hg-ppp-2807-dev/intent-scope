"use client";

import { SignInButton, useAuth } from "@clerk/nextjs";
import Link from "next/link";

export default function Home() {
  const { isSignedIn } = useAuth();

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden" style={{ background: '#0e0e0e' }}>
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full blur-[140px]" style={{ background: 'rgba(232, 65, 66, 0.08)' }} />
      <div className="pointer-events-none absolute -bottom-40 right-1/4 h-[400px] w-[400px] rounded-full blur-[120px]" style={{ background: 'rgba(245, 166, 35, 0.06)' }} />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]" style={{ background: 'rgba(46, 204, 113, 0.05)' }} />

      {/* Grid pattern overlay */}
      <div className="pointer-events-none absolute inset-0" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div className="relative z-10 mx-auto max-w-3xl space-y-10 px-6 text-center page-enter">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest" style={{ background: 'var(--red-dim)', color: 'var(--red)', border: '1px solid rgba(232,65,66,0.2)' }}>
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--red)' }}></span>
          In Development
        </div>

        {/* Title */}
        <h1 className="text-6xl font-bold tracking-tight sm:text-7xl" style={{ color: '#e8e4df' }}>
          Intent<span style={{ color: 'var(--red)' }}>Scope</span>
        </h1>

        <p className="mx-auto max-w-xl text-lg leading-relaxed" style={{ color: 'var(--muted)' }}>
          The intelligent LLM gateway that reads your prompts before routing them.
          Intent analysis · smart model selection · budget enforcement — all in one API.
        </p>

        {/* Feature pills */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {[
            { text: "Intent Analysis", color: "var(--red)" },
            { text: "Model Routing", color: "var(--yellow)" },
            { text: "Budget Control", color: "var(--green)" },
            { text: "API Keys", color: "var(--red)" },
            { text: "Analytics", color: "var(--yellow)" },
          ].map((f) => (
            <span key={f.text} className="text-xs font-semibold px-4 py-2 rounded-full" style={{ border: `1px solid ${f.color}30`, color: f.color, background: `${f.color}10` }}>
              {f.text}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center justify-center gap-4 pt-4">
          {!isSignedIn ? (
            <SignInButton mode="modal">
              <button className="rounded-xl px-8 py-4 text-sm font-bold uppercase tracking-widest shadow-lg transition-all hover:shadow-xl active:scale-[0.98]" style={{ background: 'var(--red)', color: '#fff', boxShadow: '0 8px 30px rgba(232,65,66,0.25)' }}>
                Get Started
              </button>
            </SignInButton>
          ) : (
            <Link href="/dashboard" className="rounded-xl px-8 py-4 text-sm font-bold uppercase tracking-widest shadow-lg transition-all hover:shadow-xl active:scale-[0.98]" style={{ background: 'var(--red)', color: '#fff', boxShadow: '0 8px 30px rgba(232,65,66,0.25)' }}>
              Open Dashboard
            </Link>
          )}

          <a
            href="https://github.com/pritam-palai/intent-scope"
            target="_blank" rel="noopener noreferrer"
            className="rounded-xl px-8 py-4 text-sm font-bold uppercase tracking-widest transition-all hover:bg-white/5"
            style={{ border: '1px solid #333', color: 'var(--muted)' }}
          >
            GitHub
          </a>
        </div>

        {/* Tech stack */}
        <div className="pt-10">
          <p className="text-xs uppercase tracking-widest mb-4" style={{ color: '#444' }}>Built with</p>
          <div className="flex items-center justify-center gap-6 text-xs font-mono" style={{ color: '#555' }}>
            <span>FastAPI</span>
            <span style={{ color: '#333' }}>·</span>
            <span>Next.js</span>
            <span style={{ color: '#333' }}>·</span>
            <span>Go</span>
            <span style={{ color: '#333' }}>·</span>
            <span>LiteLLM</span>
            <span style={{ color: '#333' }}>·</span>
            <span>PostgreSQL</span>
          </div>
        </div>
      </div>
    </main>
  );
}
