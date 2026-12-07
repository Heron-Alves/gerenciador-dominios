import Link from 'next/link';
import { Globe, Pencil, Eye } from 'lucide-react';
import type { domainService } from '@/services/domain.service';

type Domain = Awaited<
    ReturnType<typeof domainService.findAll>
>[number];

interface DomainTableProps {
    domains: Domain[];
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

function formatDate(date: Date) {
    return new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'UTC',
    }).format(date);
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

function DomainStatus({ domain }: { domain: Domain }) {
    const status = statusConfig[domain.status];

    return (
        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${status.className}`}
        >
            {status.label}
        </span>
    );
}

function AutoRenewStatus({ enabled }: { enabled: boolean }) {
    return (
        <span
            className={
                enabled
                    ? 'font-medium text-green-600'
                    : 'text-slate-500'
            }
        >
            {enabled ? 'Habilitada' : 'Desabilitada'}
        </span>
    );
}

function DomainActions({
    domain,
    mobile = false,
}: {
    domain: Domain;
    mobile?: boolean;
}) {
    const baseClass = mobile
        ? 'flex min-h-10 flex-1 items-center justify-center gap-2 px-3 py-2 text-sm font-medium'
        : 'inline-flex h-9 w-9 items-center justify-center';

    return (
        <div className="flex items-center justify-center gap-2">

            <Link
                href={`/domains/${domain.id}`}
                title="Visualizar detalhes e histórico"
                aria-label={`Visualizar domínio ${domain.name}`}
                className={`${baseClass} rounded-lg bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600`}
            >
                <Eye
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                />

                {mobile && <span>Detalhes</span>}
            </Link>

            <Link
                href={`/domains/${domain.id}/edit`}
                title="Editar domínio"
                aria-label={`Editar domínio ${domain.name}`}
                className={`${baseClass} rounded-lg bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`}
            >
                <Pencil
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                />

                {mobile && <span>Editar</span>}
            </Link>

        </div>
    );
}

export function DomainTable({ domains }: DomainTableProps) {
    if (domains.length === 0) {
        return (
            <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">

                <Globe
                    className="h-10 w-10 text-slate-300"
                    aria-hidden="true"
                />

                <h3 className="font-semibold text-slate-900">
                    Nenhum domínio encontrado
                </h3>

                <p className="text-sm text-slate-500">
                    Cadastre um domínio ou ajuste os filtros da pesquisa.
                </p>

            </div>
        );
    }

    return (
        <>
            {/* Visualização mobile */}
            <ul className="space-y-3 p-4 lg:hidden">

                {domains.map((domain) => (
                    <li
                        key={domain.id}
                        className="min-w-0 rounded-xl border border-slate-200 bg-white p-4"
                    >
                        <div className="flex items-start gap-2">

                            <Globe
                                className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
                                aria-hidden="true"
                            />

                            <div className="min-w-0 flex-1">

                                <h3 className="break-all text-sm font-semibold text-slate-900">
                                    {domain.name}
                                </h3>

                                <div className="mt-2">
                                    <DomainStatus domain={domain} />
                                </div>

                            </div>

                        </div>

                        <dl className="mt-4 space-y-3 border-t border-slate-100 pt-3 text-sm">

                            <div>
                                <dt className="text-xs text-slate-500">
                                    Registradora
                                </dt>

                                <dd className="mt-1 bwrap-break-word font-medium text-slate-700">
                                    {domain.registrar.name}
                                </dd>
                            </div>

                            <div className="grid grid-cols-2 gap-3">

                                <div>
                                    <dt className="text-xs text-slate-500">
                                        Vencimento
                                    </dt>

                                    <dd className="mt-1 font-medium text-slate-700">
                                        {formatDate(domain.expiresAt)}
                                    </dd>
                                </div>

                                <div>
                                    <dt className="text-xs text-slate-500">
                                        Prazo restante
                                    </dt>

                                    <dd className="mt-1 font-medium text-slate-700">
                                        {formatRemainingDays(
                                            domain.daysUntilExpiration
                                        )}
                                    </dd>
                                </div>

                            </div>

                            <div>
                                <dt className="text-xs text-slate-500">
                                    Renovação automática
                                </dt>

                                <dd className="mt-1">
                                    <AutoRenewStatus
                                        enabled={domain.autoRenew}
                                    />
                                </dd>
                            </div>

                        </dl>

                        <div className="mt-4 border-t border-slate-100 pt-3">
                            <DomainActions
                                domain={domain}
                                mobile
                            />
                        </div>

                    </li>
                ))}

            </ul>

            {/* Visualização desktop */}
            <div className="hidden overflow-x-auto lg:block">

                <table className="w-full whitespace-nowrap text-left text-sm">

                    <thead className="bg-slate-50 text-slate-600">
                        <tr>
                            <th scope="col" className="px-5 py-4 font-medium">
                                Domínio
                            </th>

                            <th scope="col" className="px-5 py-4 font-medium">
                                Registradora
                            </th>

                            <th scope="col" className="px-5 py-4 font-medium">
                                Vencimento
                            </th>

                            <th scope="col" className="px-5 py-4 font-medium">
                                Dias restantes
                            </th>

                            <th scope="col" className="px-5 py-4 font-medium">
                                Renovação automática
                            </th>

                            <th scope="col" className="px-5 py-4 font-medium">
                                Situação
                            </th>

                            <th scope="col" className="px-5 py-4 text-center font-medium">
                                Ações
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">

                        {domains.map((domain) => (
                            <tr
                                key={domain.id}
                                className="transition-colors hover:bg-slate-50"
                            >
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-2 font-medium text-slate-900">

                                        <Globe
                                            className="h-4 w-4 shrink-0 text-blue-600"
                                            aria-hidden="true"
                                        />

                                        {domain.name}

                                    </div>
                                </td>

                                <td className="px-5 py-4 text-slate-600">
                                    {domain.registrar.name}
                                </td>

                                <td className="px-5 py-4 text-slate-600">
                                    {formatDate(domain.expiresAt)}
                                </td>

                                <td className="px-5 py-4 text-slate-600">
                                    {formatRemainingDays(
                                        domain.daysUntilExpiration
                                    )}
                                </td>

                                <td className="px-5 py-4">
                                    <AutoRenewStatus
                                        enabled={domain.autoRenew}
                                    />
                                </td>

                                <td className="px-5 py-4">
                                    <DomainStatus domain={domain} />
                                </td>

                                <td className="px-5 py-4">
                                    <DomainActions domain={domain} />
                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>

            </div>

            <div className="border-t border-slate-200 px-4 py-4 text-sm text-slate-500 sm:px-5">
                Exibindo {domains.length}{' '}
                {domains.length === 1 ? 'domínio' : 'domínios'}
            </div>

        </>
    );
}