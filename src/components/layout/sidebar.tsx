
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
    Globe,
    LayoutDashboard,
    Building2,
    X,
} from 'lucide-react';

// Define os itens de navegação do sistema.
const navigationItems = [
    {
        label: 'Dashboard',
        href: '/',
        icon: LayoutDashboard,
    },
    {
        label: 'Domínios',
        href: '/domains',
        icon: Globe,
    },
    {
        label: 'Registradoras',
        href: '/registrars',
        icon: Building2,
    },
];

// Define as propriedades do menu lateral.
interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export function Sidebar({
    isOpen,
    onClose,
}: SidebarProps) {

    const pathname = usePathname();

    // Identifica a página ativa na navegação.
    function isActive(href: string) {
        if (href === '/') {
            return pathname === '/';
        }

        return (
            pathname === href ||
            pathname.startsWith(`${href}/`)
        );
    }

    return (
        <>
            {/* Fundo escurecido em dispositivos móveis */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    onClick={onClose}
                    aria-hidden="true"
                />
            )}

            {/* Menu lateral */}
            <aside
                className={`
                    fixed inset-y-0 left-0 z-50
                    flex w-64 flex-col
                    bg-sidebar text-white
                    transition-transform duration-300
                    lg:translate-x-0 lg:visible
                    ${isOpen
                        ? 'translate-x-0 visible'
                        : '-translate-x-full invisible'
                    }
                `}
            >

                {/* Identidade visual */}
                <div className="flex h-20 items-center gap-3 border-b border-slate-800 px-5">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary">
                        <Globe size={25} />
                    </div>

                    <div>
                        <h1 className="text-base font-bold">
                            Domain Manager
                        </h1>

                        <p className="text-xs text-slate-400">
                            Gestão de domínios
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="ml-auto text-slate-400 hover:text-white lg:hidden"
                        aria-label="Fechar menu"
                    >
                        <X size={20} />
                    </button>

                </div>

                {/* Navegação principal */}
                <nav
                    className="flex-1 overflow-y-auto px-4 py-6"
                    aria-label="Menu principal"
                >

                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Menu principal
                    </p>

                    <div className="space-y-2">

                        {navigationItems.map((item) => {

                            const Icon = item.icon;
                            const active = isActive(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={onClose}
                                    aria-current={
                                        active ? 'page' : undefined
                                    }
                                    className={`
                                        flex items-center gap-3
                                        rounded-lg px-3 py-3
                                        text-sm font-medium
                                        transition-colors
                                        ${active
                                            ? 'bg-primary text-white'
                                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                        }
                                    `}
                                >
                                    <Icon size={20} />

                                    <span>{item.label}</span>

                                </Link>
                            );
                        })}

                    </div>

                </nav>

                {/* Rodapé do menu */}
                <div className="border-t border-slate-800 px-5 py-5">

                    <p className="text-sm font-medium text-slate-300">
                        Domain Manager
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                        Versão 1.0.0
                    </p>

                </div>

            </aside>
        </>
    );
}
