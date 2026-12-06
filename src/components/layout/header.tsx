'use client';

import { Globe, Menu } from 'lucide-react';

interface HeaderProps {
    onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
    return (
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">

            <div className="flex min-w-0 items-center gap-3">

                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Abrir menu de navegação"
                    aria-controls="main-sidebar"
                    className="shrink-0 rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-600 lg:hidden"
                >
                    <Menu className="h-6 w-6" />
                </button>

                <Globe className="h-5 w-5 shrink-0 text-blue-600" />

                <div className="min-w-0">
                    <h1 className="text-sm font-semibold text-slate-900">
                        Gerenciador de Domínios
                    </h1>

                    <p className="text-xs text-slate-500">
                        Painel administrativo
                    </p>
                </div>

            </div>

        </header>
    );
}