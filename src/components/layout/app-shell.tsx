
'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';

import { Sidebar } from './sidebar';
import { Header } from './header';

// Define as propriedades do layout principal.
interface AppShellProps {
    children: ReactNode;
}

export function AppShell({
    children,
}: AppShellProps) {

    // Controla a abertura do menu em dispositivos móveis.
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-background">

            {/* Menu lateral do sistema */}
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            {/* Área principal da aplicação */}
            <div className="min-w-0 lg:pl-64">

                {/* Cabeçalho do sistema */}
                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                />

                {/* Conteúdo dinâmico das páginas */}
                <main className="p-4 sm:p-6 lg:p-8">
                    {children}
                </main>

            </div>

        </div>
    );
}
