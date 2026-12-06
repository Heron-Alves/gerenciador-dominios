'use client';

import { useState } from 'react';
import Link from 'next/link';

import {
    Search,
    SlidersHorizontal,
    ChevronDown,
} from 'lucide-react';

interface DomainFiltersProps {
    registrars: {
        id: number;
        name: string;
    }[];

    filters: {
        search?: string;
        status?: string;
        registrarId?: number;
        autoRenew?: boolean;
        sortBy?: string;
        order?: string;
    };
}

const fieldClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100';

const labelClass =
    'mb-2 block text-sm font-medium text-slate-600';

export function DomainFilters({
    registrars,
    filters,
}: DomainFiltersProps) {
    const [isOpen, setIsOpen] = useState(false);

    const activeFiltersCount = [
        Boolean(filters.search?.trim()),
        Boolean(filters.status),
        filters.registrarId !== undefined,
        filters.autoRenew !== undefined,
        Boolean(filters.sortBy && filters.sortBy !== 'expiresAt'),
        Boolean(filters.order && filters.order !== 'asc'),
    ].filter(Boolean).length;

    return (
        <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

            <div className="hidden items-center gap-2 md:mb-5 md:flex">

                <SlidersHorizontal
                    className="h-5 w-5 text-blue-600"
                    aria-hidden="true"
                />

                <h2 className="font-semibold text-slate-900">
                    Filtros e pesquisa
                </h2>

                {activeFiltersCount > 0 && (
                    <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-700">
                        {activeFiltersCount} ativos
                    </span>
                )}

            </div>

            <button
                type="button"
                onClick={() => setIsOpen((current) => !current)}
                aria-expanded={isOpen}
                aria-controls="domain-filters-form"
                className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-blue-600 md:hidden"
            >
                <div className="flex min-w-0 flex-wrap items-center gap-2">

                    <SlidersHorizontal
                        className="h-5 w-5 shrink-0 text-blue-600"
                        aria-hidden="true"
                    />

                    <span className="text-sm font-semibold text-slate-900">
                        Filtros e pesquisa
                    </span>

                    {activeFiltersCount > 0 && (
                        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                            {activeFiltersCount}
                        </span>
                    )}

                </div>

                <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''
                        }`}
                    aria-hidden="true"
                />

            </button>

            <div
                id="domain-filters-form"
                className={`${isOpen ? 'mt-4 block' : 'hidden'
                    } md:mt-0 md:block`}
            >
                <form
                    action="/domains"
                    method="GET"
                    className="space-y-4"
                >
                    <div className="relative">

                        <Search
                            className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400"
                            aria-hidden="true"
                        />

                        <input
                            type="search"
                            name="search"
                            aria-label="Buscar domínio"
                            placeholder="Buscar pelo nome do domínio..."
                            defaultValue={filters.search ?? ''}
                            className={`${fieldClass} pl-10`}
                        />

                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

                        <div>
                            <label
                                htmlFor="status"
                                className={labelClass}
                            >
                                Situação
                            </label>

                            <select
                                id="status"
                                name="status"
                                defaultValue={filters.status ?? ''}
                                className={fieldClass}
                            >
                                <option value="">Todas</option>
                                <option value="ACTIVE">Ativo</option>
                                <option value="EXPIRING_SOON">
                                    Vence em breve
                                </option>
                                <option value="EXPIRED">
                                    Vencido
                                </option>
                            </select>
                        </div>

                        <div>
                            <label
                                htmlFor="registrarId"
                                className={labelClass}
                            >
                                Registradora
                            </label>

                            <select
                                id="registrarId"
                                name="registrarId"
                                defaultValue={filters.registrarId ?? ''}
                                className={fieldClass}
                            >
                                <option value="">Todas</option>

                                {registrars.map((registrar) => (
                                    <option
                                        key={registrar.id}
                                        value={registrar.id}
                                    >
                                        {registrar.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label
                                htmlFor="autoRenew"
                                className={labelClass}
                            >
                                Renovação automática
                            </label>

                            <select
                                id="autoRenew"
                                name="autoRenew"
                                defaultValue={
                                    filters.autoRenew === undefined
                                        ? ''
                                        : String(filters.autoRenew)
                                }
                                className={fieldClass}
                            >
                                <option value="">Todas</option>
                                <option value="true">
                                    Habilitada
                                </option>
                                <option value="false">
                                    Desabilitada
                                </option>
                            </select>
                        </div>

                        <div>
                            <label
                                htmlFor="sortBy"
                                className={labelClass}
                            >
                                Ordenar por
                            </label>

                            <select
                                id="sortBy"
                                name="sortBy"
                                defaultValue={
                                    filters.sortBy ?? 'expiresAt'
                                }
                                className={fieldClass}
                            >
                                <option value="expiresAt">
                                    Vencimento
                                </option>
                                <option value="name">
                                    Nome
                                </option>
                                <option value="createdAt">
                                    Cadastro
                                </option>
                            </select>
                        </div>

                        <div>
                            <label
                                htmlFor="order"
                                className={labelClass}
                            >
                                Ordem
                            </label>

                            <select
                                id="order"
                                name="order"
                                defaultValue={filters.order ?? 'asc'}
                                className={fieldClass}
                            >
                                <option value="asc">
                                    Crescente
                                </option>
                                <option value="desc">
                                    Decrescente
                                </option>
                            </select>
                        </div>

                    </div>

                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                        <Link
                            href="/domains"
                            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-600"
                        >
                            Limpar filtros
                        </Link>

                        <button
                            type="submit"
                            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                            <Search
                                className="h-4 w-4"
                                aria-hidden="true"
                            />

                            Aplicar filtros
                        </button>

                    </div>

                </form>
            </div>

        </section>
    );
}