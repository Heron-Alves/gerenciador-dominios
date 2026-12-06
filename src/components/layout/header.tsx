'use client';

import { Globe, Menu } from 'lucide-react';

// Propriedades recebidas pelo cabeçalho
interface HeaderProps {
    onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
    return (
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">

            <div className="flex items-center gap-3">

                {/* Botão para abrir o menu em dispositivos móveis */}
                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Abrir menu de navegação"
                    className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 lg:hidden"
                >
                    <Menu className="h-6 w-6" />
                </button>

                {/* Identificação do sistema */}
                <Globe className="h-5 w-5 text-blue-600" />

                <div>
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