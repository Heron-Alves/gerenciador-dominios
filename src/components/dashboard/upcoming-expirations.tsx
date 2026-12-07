import { CalendarClock, Globe } from 'lucide-react';

interface UpcomingDomain {
    id: number;
    name: string;
    expiresAt: Date | string;
    daysUntilExpiration: number;
    status: 'ACTIVE' | 'EXPIRING_SOON' | 'EXPIRED';
    registrar: {
        name: string;
    };
}

interface UpcomingExpirationsProps {
    domains: UpcomingDomain[];
}

const statusConfig = {
    ACTIVE: {
        label: 'Ativo',
        className: 'bg-green-100 text-green-700',
    },
    EXPIRING_SOON: {
        label: 'Vence em breve',
        className: 'bg-amber-100 text-amber-700',
    },
    EXPIRED: {
        label: 'Vencido',
        className: 'bg-red-100 text-red-700',
    },
};

function formatDate(date: Date | string) {
    return new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'UTC',
    }).format(new Date(date));
}

function formatRemainingDays(days: number) {
    if (days < 0) {
        const absoluteDays = Math.abs(days);

        return `Vencido há ${absoluteDays} ${absoluteDays === 1 ? 'dia' : 'dias'
            }`;
    }

    if (days === 0) {
        return 'Vence hoje';
    }

    return `${days} ${days === 1 ? 'dia' : 'dias'}`;
}

export function UpcomingExpirations({
    domains,
}: UpcomingExpirationsProps) {
    return (
        <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

            <div className="flex items-center gap-3 border-b border-slate-200 p-4 sm:p-5">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 sm:h-11 sm:w-11">
                    <CalendarClock
                        className="h-5 w-5"
                        aria-hidden="true"
                    />
                </div>

                <div className="min-w-0">
                    <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
                        Próximos vencimentos
                    </h2>

                    <p className="text-xs text-slate-500 sm:text-sm">
                        Acompanhe os prazos de renovação dos seus domínios.
                    </p>
                </div>

            </div>

            {domains.length === 0 ? (

                <div className="flex flex-col items-center px-5 py-12 text-center">

                    <CalendarClock
                        className="mb-3 h-10 w-10 text-slate-300"
                        aria-hidden="true"
                    />

                    <p className="font-medium text-slate-700">
                        Nenhum vencimento encontrado
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                        Os próximos vencimentos aparecerão aqui.
                    </p>

                </div>

            ) : (
                <>
                    {/* Visualização mobile */}
                    <ul className="space-y-3 p-4 md:hidden">

                        {domains.map((domain) => (
                            <li
                                key={domain.id}
                                className="rounded-xl border border-slate-200 p-4"
                            >
                                <div className="flex items-start gap-2">

                                    <Globe
                                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                                        aria-hidden="true"
                                    />

                                    <div className="min-w-0">
                                        <p className="break-all text-sm font-semibold text-slate-900">
                                            {domain.name}
                                        </p>

                                        <p className="mt-1 bwrap-break-word text-xs text-slate-500">
                                            {domain.registrar.name}
                                        </p>
                                    </div>

                                </div>

                                <div className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Vencimento
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-slate-700">
                                            {formatDate(domain.expiresAt)}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Prazo restante
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-slate-700">
                                            {formatRemainingDays(
                                                domain.daysUntilExpiration
                                            )}
                                        </p>
                                    </div>

                                </div>

                                <div className="mt-3">
                                    <span
                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusConfig[domain.status].className}`}
                                    >
                                        {statusConfig[domain.status].label}
                                    </span>
                                </div>

                            </li>
                        ))}

                    </ul>

                    {/* Visualização desktop */}
                    <div className="hidden overflow-x-auto md:block">

                        <table className="w-full text-left text-sm">

                            <thead className="bg-slate-50 text-slate-600">
                                <tr>
                                    <th scope="col" className="px-5 py-3 font-medium">
                                        Domínio
                                    </th>

                                    <th scope="col" className="px-5 py-3 font-medium">
                                        Registradora
                                    </th>

                                    <th scope="col" className="px-5 py-3 font-medium">
                                        Vencimento
                                    </th>

                                    <th scope="col" className="px-5 py-3 font-medium">
                                        Dias restantes
                                    </th>

                                    <th scope="col" className="px-5 py-3 font-medium">
                                        Situação
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {domains.map((domain) => (
                                    <tr
                                        key={domain.id}
                                        className="transition-colors hover:bg-slate-50"
                                    >
                                        <td className="whitespace-nowrap px-5 py-4">
                                            <div className="flex items-center gap-2">

                                                <Globe
                                                    className="h-4 w-4 shrink-0 text-blue-600"
                                                    aria-hidden="true"
                                                />

                                                <span className="font-medium text-slate-900">
                                                    {domain.name}
                                                </span>

                                            </div>
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                                            {domain.registrar.name}
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                                            {formatDate(domain.expiresAt)}
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-700">
                                            {formatRemainingDays(
                                                domain.daysUntilExpiration
                                            )}
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4">
                                            <span
                                                className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusConfig[domain.status].className}`}
                                            >
                                                {statusConfig[domain.status].label}
                                            </span>
                                        </td>
                                    </tr>
                                ))}

                            </tbody>

                        </table>

                    </div>
                </>
            )}

        </section>
    );
}