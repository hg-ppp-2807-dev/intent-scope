"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";

const LINKS = [
    { name: "Command Center", href: "/dashboard", icon: "◫" }, /* Overview */
    { name: "Live Intents", href: "/dashboard/usage", icon: "∿" }, /* Usage */
    { name: "Token Metrics", href: "/dashboard/keys", icon: "◈" }, /* Keys */
    { name: "Security Nodes", href: "/dashboard/playground", icon: "⎊" }, /* Playground */
    { name: "System Logs", href: "/dashboard/settings", icon: "⌗" }, /* Settings */
];

export default function Sidebar() {
    const pathname = usePathname();
    const { user } = useUser();

    return (
        <div className="flex w-[260px] flex-col shrink-0" style={{ background: '#0a0a0a', borderRight: '1px solid var(--border)' }}>
            {/* Logo */}
            <div className="flex h-20 items-center px-6 gap-3">
                <div className="w-8 h-8 flex items-center justify-center rounded-md" style={{ background: 'var(--red)' }}>
                    <span className="text-white font-black text-lg">@</span>
                </div>
                <Link href="/dashboard" className="text-lg font-black tracking-tight uppercase">
                    Intent<span style={{ color: 'var(--red)' }}>Scope</span>
                </Link>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-4 py-6 space-y-2">
                {LINKS.map((link) => {
                    const isActive =
                        pathname === link.href ||
                        (link.href !== "/dashboard" && pathname.startsWith(link.href));

                    return (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="flex items-center gap-4 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-150"
                            style={{
                                background: isActive ? 'var(--red-dim)' : 'transparent',
                                color: isActive ? 'var(--red)' : 'var(--muted)',
                                border: isActive ? '1px solid rgba(255, 51, 68, 0.2)' : '1px solid transparent',
                            }}
                        >
                            <span className="text-lg opacity-80">{link.icon}</span>
                            {link.name}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer Status + User Profile */}
            <div className="p-4">
                <div className="rounded-xl p-4 mb-4 flex items-center justify-between" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                    <div>
                        <div className="text-[10px] font-bold tracking-widest uppercase" style={{ color: 'var(--muted)' }}>Core Status</div>
                        <div className="text-[10px] font-mono mt-0.5" style={{ color: 'var(--muted)' }}>NODE-772_STABLE</div>
                    </div>
                    <div className="w-2 h-2 rounded-full" style={{ background: 'var(--green)', boxShadow: '0 0 8px var(--green)' }}></div>
                </div>

                <div className="flex items-center gap-3 px-2">
                    <UserButton appearance={{ elements: { avatarBox: "w-10 h-10 rounded-lg" } }} />
                    <div className="flex-1 overflow-hidden">
                        <div className="text-xs font-bold truncate">{user?.firstName || "Ops Commander"}</div>
                        <div className="text-[10px] uppercase tracking-widest text-[var(--red)]">LEVEL 4 AUTH</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
