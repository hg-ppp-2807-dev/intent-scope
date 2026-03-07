import { UserButton } from "@clerk/nextjs";
import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen overflow-hidden" style={{ background: 'var(--background)', color: 'var(--foreground)' }}>
            <Sidebar />

            <div className="flex flex-1 flex-col overflow-hidden">
                {/* Top bar */}
                <header className="flex h-14 items-center justify-between px-8 shrink-0" style={{ borderBottom: '1px solid #222', background: '#131313' }}>
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--yellow)' }}></div>
                        <span className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--muted)' }}>
                            Dashboard
                        </span>
                    </div>
                    <UserButton />
                </header>

                <main className="flex-1 overflow-y-auto p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
