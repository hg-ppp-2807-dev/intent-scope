"use client";

import { SignInButton, useAuth } from "@clerk/nextjs";
import Link from "next/link";

export default function Home() {
  const { isSignedIn } = useAuth();

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-2xl space-y-8 px-6 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
          Intent<span className="text-indigo-400">Scope</span>
        </h1>

        <p className="mx-auto max-w-lg text-lg leading-relaxed text-slate-400">
          The intelligent LLM gateway that understands your prompts. Route,
          throttle, and observe every request — powered by intent-driven
          adaptive scoping.
        </p>

        <div className="flex items-center justify-center gap-4 pt-2">
          {!isSignedIn ? (
            <SignInButton mode="modal">
              <button className="rounded-xl bg-indigo-600 px-8 py-3.5 text-sm font-semibold shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/40 active:scale-[0.98]">
                Get Started
              </button>
            </SignInButton>
          ) : (
            <Link
              href="/dashboard"
              className="rounded-xl bg-indigo-600 px-8 py-3.5 text-sm font-semibold shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/40 active:scale-[0.98]"
            >
              Open Dashboard
            </Link>
          )}

          <a
            href="https://github.com/intentscope"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-700 px-8 py-3.5 text-sm font-semibold transition-colors hover:border-slate-500 hover:bg-white/5"
          >
            GitHub
          </a>
        </div>
      </div>
    </main>
  );
}
