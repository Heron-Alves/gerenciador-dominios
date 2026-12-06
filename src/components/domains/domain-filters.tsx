import Link from 'next/link';
import { Search, SlidersHorizontal } from 'lucide-react';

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

// Define o estilo padrão dos campos de filtro.
const fieldClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100';

export function DomainFilters({
    registrars,
    filters,
}: DomainFiltersProps) {

    return (
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            {/* Cabeçalho dos filtros */}
            <div className="mb-5 flex items-center gap-2">

                <SlidersHorizontal className="h-5 w-5 text-blue-600" />

                <h2 className="font-semibold text-slate-900">
                    Filtros e pesquisa
                </h2>

            </div>

            {/* Formulário de pesquisa e filtros */}
            <form action="/domains" method="GET" className="space-y-4">

                {/* Busca pelo nome do domínio */}
                <div className="relative">

                    <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />

                    <input
                        type="search"
                        name="search"
                        aria-label="Buscar domínio"
                        placeholder="Buscar pelo nome do domínio..."
                        defaultValue={filters.search ?? ''}
                        className={`${fieldClass} pl-10`}
                    />

                </div>

                {/* Campos de filtragem */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

                    <div>
                        <label
                            htmlFor="status"
                            className="mb-2 block text-sm font-medium text-slate-600"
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
                            <option value="EXPIRED">Vencido</option>
                        </select>
                    </div>

                    <div>
                        <label
                            htmlFor="registrarId"
                            className="mb-2 block text-sm font-medium text-slate-600"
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
                            className="mb-2 block text-sm font-medium text-slate-600"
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
                            <option value="true">Habilitada</option>
                            <option value="false">Desabilitada</option>
                        </select>
                    </div>

                    <div>
                        <label
                            htmlFor="sortBy"
                            className="mb-2 block text-sm font-medium text-slate-600"
                        >
                            Ordenar por
                        </label>

                        <select
                            id="sortBy"
                            name="sortBy"
                            defaultValue={filters.sortBy ?? 'expiresAt'}
                            className={fieldClass}
                        >
                            <option value="expiresAt">Vencimento</option>
                            <option value="name">Nome</option>
                            <option value="createdAt">Cadastro</option>
                        </select>
                    </div>

                    <div>
                        <label
                            htmlFor="order"
                            className="mb-2 block text-sm font-medium text-slate-600"
                        >
                            Ordem
                        </label>

                        <select
                            id="order"
                            name="order"
                            defaultValue={filters.order ?? 'asc'}
                            className={fieldClass}
                        >
                            <option value="asc">Crescente</option>
                            <option value="desc">Decrescente</option>
                        </select>
                    </div>

                </div>

                {/* Ações do formulário */}
                <div className="flex flex-wrap justify-end gap-3">

                    <Link
                        href="/domains"
                        className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
                    >
                        Limpar filtros
                    </Link>

                    <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                    >
                        <Search className="h-4 w-4" />

                        Aplicar filtros
                    </button>

                </div>

            </form>

        </section>
    );
}