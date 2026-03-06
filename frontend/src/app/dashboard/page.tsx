import { UserButton } from "@clerk/nextjs";

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
            {/* ── Header ─────────────────────────────────────────── */}
            <header className="flex items-center justify-between border-b border-slate-800 px-8 py-4">
                <h1 className="text-2xl font-bold tracking-tight">
                    Intent<span className="text-indigo-400">Scope</span>
                </h1>
                <UserButton />
            </header>

            {/* ── Content ────────────────────────────────────────── */}
            <main className="mx-auto max-w-6xl px-8 py-10">
                <h2 className="mb-8 text-3xl font-bold">Dashboard</h2>

                {/* Stats grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {/* Total Requests */}
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur">
                        <p className="mb-1 text-sm font-medium text-slate-400">
                            Total Requests
                        </p>
                        <p className="text-3xl font-bold">0</p>
                        <p className="mt-2 text-xs text-slate-500">
                            Waiting for first request…
                        </p>
                    </div>

                    {/* Tokens Used */}
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur">
                        <p className="mb-1 text-sm font-medium text-slate-400">
                            Tokens Used
                        </p>
                        <p className="text-3xl font-bold">0</p>
                        <p className="mt-2 text-xs text-slate-500">
                            Connect an LLM to start tracking
                        </p>
                    </div>

                    {/* Active Models */}
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur">
                        <p className="mb-1 text-sm font-medium text-slate-400">
                            Active Models
                        </p>
                        <p className="text-3xl font-bold">0</p>
                        <p className="mt-2 text-xs text-slate-500">
                            Add models in Settings
                        </p>
                    </div>
                </div>

                {/* Recent Activity placeholder */}
                <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur">
                    <h3 className="mb-4 text-lg font-semibold">Recent Activity</h3>
                    <p className="text-sm text-slate-500">
                        No activity yet. Make your first LLM request through the gateway to
                        see logs here.
                    </p>
                </div>
            </main>
        </div>
    );
}
