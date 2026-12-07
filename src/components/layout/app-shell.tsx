'use client';

import { useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

import { Sidebar } from './sidebar';
import { Header } from './header';

interface AppShellProps {
    children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Renderiza a tela de login sem o layout administrativo.
    if (pathname === '/login') {
        return <>{children}</>;
    }

    // Layout padrão do ambiente administrativo.
    return (
        <div className="min-h-screen bg-background">

            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="min-w-0 lg:pl-64">

                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                />

                <main className="p-4 sm:p-6 lg:p-8">
                    {children}
                </main>

            </div>

        </div>
    );
}