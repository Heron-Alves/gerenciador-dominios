'use client';

import { useState } from 'react';
import { Globe, Menu, LogOut, Loader2, UserRound } from 'lucide-react';

interface HeaderProps {
    onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Encerra a sessão do administrador.
    async function handleLogout() {
        setLoading(true);
        setError('');

        try {
            const response = await fetch('/api/auth/logout', {
                method: 'POST',
            });

            if (!response.ok) {
                throw new Error('Não foi possível encerrar a sessão.');
            }

            window.location.replace('/login');

        } catch {
            setError('Não foi possível sair. Tente novamente.');
            setLoading(false);
        }
    }

    return (
        <header className="flex min-h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2 sm:px-6">

            {/* IDENTIDADE E MENU MOBILE */}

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

                <Globe className="hidden h-5 w-5 shrink-0 text-blue-600 sm:block" />

                <div className="min-w-0">

                    <h1 className="truncate text-sm font-semibold text-slate-900">
                        Gerenciador de Domínios
                    </h1>

                    <p className="text-xs text-slate-500">
                        Painel administrativo
                    </p>

                </div>

            </div>

            {/* ÁREA DO ADMINISTRADOR */}

            <div className="flex shrink-0 items-center gap-2 sm:gap-4">

                {/* PERFIL */}

                <div className="hidden items-center gap-3 md:flex">

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50">

                        <UserRound className="h-5 w-5 text-blue-600" />

                    </div>

                    <div>

                        <p className="text-sm font-semibold text-slate-700">
                            Administrador
                        </p>

                        <p className="text-xs text-slate-500">
                            Acesso administrativo
                        </p>

                    </div>

                </div>

                {/* DIVISÓRIA */}

                <div className="hidden h-8 w-px bg-slate-200 md:block" />

                {/* BOTÃO DE LOGOUT */}

                <div className="relative">

                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loading}
                        aria-label="Sair do sistema"
                        title="Sair do sistema"
                        className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >

                        {loading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <LogOut className="h-4 w-4" />
                        )}

                        <span className="hidden sm:inline">
                            {loading ? 'Saindo...' : 'Sair'}
                        </span>

                    </button>

                    {error && (
                        <div
                            role="alert"
                            className="absolute right-0 top-full z-50 mt-2 w-56 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700 shadow-lg"
                        >
                            {error}
                        </div>
                    )}

                </div>

            </div>

        </header>
    );
}