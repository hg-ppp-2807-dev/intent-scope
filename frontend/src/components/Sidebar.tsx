"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
    { name: "Overview", href: "/dashboard", icon: "◉" },
    { name: "API Keys", href: "/dashboard/keys", icon: "⚿" },
    { name: "Usage", href: "/dashboard/usage", icon: "▤" },
    { name: "Playground", href: "/dashboard/playground", icon: "⟐" },
    { name: "Settings", href: "/dashboard/settings", icon: "⚙" },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex w-60 flex-col shrink-0" style={{ background: '#131313', borderRight: '1px solid #222' }}>
            {/* Logo */}
            <div className="flex h-16 items-center px-5 gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: 'var(--red)', color: '#fff' }}>IS</div>
                <Link href="/dashboard" className="text-lg font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>
                    Intent<span style={{ color: 'var(--yellow)' }}>Scope</span>
                </Link>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-3 py-4 space-y-1">
                {LINKS.map((link) => {
                    const isActive =
                        pathname === link.href ||
                        (link.href !== "/dashboard" && pathname.startsWith(link.href));

                    return (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150"
                            style={{
                                background: isActive ? 'var(--red-dim)' : 'transparent',
                                color: isActive ? 'var(--red)' : 'var(--muted)',
                                borderLeft: isActive ? '3px solid var(--red)' : '3px solid transparent',
                            }}
                        >
                            <span className="text-base">{link.icon}</span>
                            {link.name}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="px-5 py-4" style={{ borderTop: '1px solid #222' }}>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: 'var(--green)', boxShadow: '0 0 8px var(--green)' }}></div>
                    <span className="text-xs font-medium" style={{ color: 'var(--muted)' }}>Gateway Online</span>
                </div>
            </div>
        </div>
    );
}
