import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DomainRenewDialog } from '@/components/domains/domain-renew-dialog';
import { DomainDeleteDialog } from '@/components/domains/domain-delete-dialog';
import { DomainDns } from '@/components/domains/domain-dns';
import { DomainSsl } from '@/components/domains/domain-ssl';
import { requirePageSession } from '@/lib/session';

import {
    ArrowLeft,
    Globe,
    Pencil,
    History,
    PlusCircle,
    RefreshCw,
    Clock,
} from 'lucide-react';

import { domainService } from '@/services/domain.service';

// Garante que os dados sejam atualizados a cada requisição.
export const dynamic = 'force-dynamic';

interface DomainDetailsPageProps {
    params: Promise<{
        id: string;
    }>;
}

// Define os estilos de cada situação do domínio.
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

// Define a apresentação das atividades do histórico.
const historyConfig = {
    CREATED: {
        label: 'Domínio cadastrado',
        icon: PlusCircle,
        className: 'bg-green-100 text-green-600',
    },
    UPDATED: {
        label: 'Domínio atualizado',
        icon: Pencil,
        className: 'bg-blue-100 text-blue-600',
    },
    RENEWED: {
        label: 'Domínio renovado',
        icon: RefreshCw,
        className: 'bg-purple-100 text-purple-600',
    },
};

// Formata datas sem alterações causadas pelo fuso horário.
function formatDate(date: Date | null) {
    if (!date) {
        return 'Não informada';
    }

    return new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'UTC',
    }).format(date);
}

// Formata a data e o horário das atividades.
function formatDateTime(date: Date) {
    return new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short',
        timeZone: 'America/Sao_Paulo',
    }).format(date);
}

export default async function DomainDetailsPage({
    params,
}: DomainDetailsPageProps) {

    // Exige uma sessão válida.
    await requirePageSession();

    const { id } = await params;

    const domainId = Number(id);

    // Valida o identificador recebido pela URL.
    if (
        !/^\d+$/.test(id) ||
        !Number.isSafeInteger(domainId) ||
        domainId <= 0 ||
        domainId > 2147483647
    ) {
        notFound();
    }

    // Consulta o domínio e seu histórico de atividades.
    const domain = await domainService.findById(domainId);

    if (!domain) {
        notFound();
    }

    const status = statusConfig[domain.status];

    return (
        <div className="space-y-6">

            {/* Navegação de retorno */}
            <Link
                href="/domains"
                className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-blue-600"
            >
                <ArrowLeft className="h-4 w-4" />

                Voltar para domínios
            </Link>

            {/* Cabeçalho da página */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div className="min-w-0">

                    <div className="flex flex-wrap items-center gap-3">

                        <h1 className="break-all text-2xl font-bold text-slate-900">
                            {domain.name}
                        </h1>

                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${status.className}`}>
                            {status.label}
                        </span>

                    </div>

                    <p className="mt-1 text-sm text-slate-500">
                        Consulte as informações e o histórico do domínio.
                    </p>

                </div>

                {/* Ações do domínio */}
                <div className="flex flex-wrap items-center gap-3">

                    {/* Botão de edição */}
                    <Link
                        href={`/domains/${domain.id}/edit`}
                        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                    >
                        <Pencil className="h-4 w-4" />

                        Editar domínio
                    </Link>

                    {/* Botão de renovação */}
                    <DomainRenewDialog
                        domainId={domain.id}
                        domainName={domain.name}
                        expiresAt={domain.expiresAt.toISOString()}
                    />

                    <DomainDeleteDialog
                        domainId={domain.id}
                        domainName={domain.name}
                    />

                </div>

            </div>

            {/* Informações do domínio */}
            <section className="rounded-xl border border-slate-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-slate-200 p-5">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100">

                        <Globe className="h-5 w-5 text-blue-600" />

                    </div>

                    <div>

                        <h2 className="font-semibold text-slate-900">
                            Informações do domínio
                        </h2>

                        <p className="text-sm text-slate-500">
                            Dados cadastrais e informações de vencimento.
                        </p>

                    </div>

                </div>

                <dl className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">

                    <div>
                        <dt className="text-sm text-slate-500">
                            Nome do domínio
                        </dt>

                        <dd className="mt-1 break-all font-medium text-slate-900">
                            {domain.name}
                        </dd>
                    </div>

                    <div>
                        <dt className="text-sm text-slate-500">
                            Registradora
                        </dt>

                        <dd className="mt-1 font-medium text-slate-900">
                            {domain.registrar.name}
                        </dd>
                    </div>

                    <div>
                        <dt className="text-sm text-slate-500">
                            Data de registro
                        </dt>

                        <dd className="mt-1 font-medium text-slate-900">
                            {formatDate(domain.registeredAt)}
                        </dd>
                    </div>

                    <div>
                        <dt className="text-sm text-slate-500">
                            Vencimento do domínio
                        </dt>

                        <dd className="mt-1 font-medium text-slate-900">
                            {formatDate(domain.expiresAt)}
                        </dd>
                    </div>

                    <div>
                        <dt className="text-sm text-slate-500">
                            Dias restantes do domínio
                        </dt>

                        <dd className="mt-1 font-medium text-slate-900">

                            {domain.daysUntilExpiration < 0
                                ? `Vencido há ${Math.abs(domain.daysUntilExpiration)} dias`
                                : domain.daysUntilExpiration === 0
                                    ? 'Vence hoje'
                                    : `${domain.daysUntilExpiration} dias`}

                        </dd>
                    </div>

                    <div>
                        <dt className="text-sm text-slate-500">
                            Renovação automática
                        </dt>

                        <dd className={`mt-1 font-medium ${domain.autoRenew
                            ? 'text-green-600'
                            : 'text-slate-600'
                            }`}>

                            {domain.autoRenew
                                ? 'Habilitada'
                                : 'Desabilitada'}

                        </dd>
                    </div>

                    {/* Observações cadastradas */}
                    <div className="border-t border-slate-100 pt-5 sm:col-span-2 lg:col-span-3">

                        <dt className="text-sm text-slate-500">
                            Observações
                        </dt>

                        <dd className="mt-2 whitespace-pre-wrap bwrap-break-word text-sm text-slate-700">
                            {domain.notes || 'Nenhuma observação cadastrada.'}
                        </dd>

                    </div>

                </dl>

            </section>

            <DomainDns domainId={domain.id} />

            <DomainSsl domainId={domain.id} />

            {/* Histórico de atividades */}
            <section className="rounded-xl border border-slate-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-slate-200 p-5">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100">

                        <History className="h-5 w-5 text-blue-600" />

                    </div>

                    <div>

                        <h2 className="font-semibold text-slate-900">
                            Histórico de atividades
                        </h2>

                        <p className="text-sm text-slate-500">
                            Acompanhe as alterações realizadas neste domínio.
                        </p>

                    </div>

                </div>

                <div className="p-6">

                    {domain.histories.length === 0 ? (

                        <div className="flex flex-col items-center gap-3 py-8 text-center">

                            <Clock className="h-10 w-10 text-slate-300" />

                            <p className="text-sm text-slate-500">
                                Nenhuma atividade registrada.
                            </p>

                        </div>

                    ) : (

                        /* Linha do tempo das atividades */
                        <ol className="space-y-6">

                            {domain.histories.map((history, index) => {

                                const config = historyConfig[history.action];
                                const Icon = config.icon;

                                return (
                                    <li
                                        key={history.id}
                                        className="relative flex gap-4"
                                    >

                                        {/* Linha de conexão entre atividades */}
                                        {index < domain.histories.length - 1 && (
                                            <div
                                                aria-hidden="true"
                                                className="absolute bottom-0 left-5 top-10 -mb-6 w-px bg-slate-200"
                                            />
                                        )}

                                        <div className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${config.className}`}>

                                            <Icon className="h-5 w-5" />

                                        </div>

                                        <div className="min-w-0 flex-1 pb-2">

                                            <h3 className="font-medium text-slate-900">
                                                {config.label}
                                            </h3>

                                            <p className="mt-1 bwrap-break-word text-sm text-slate-600">
                                                {history.description}
                                            </p>

                                            <p className="mt-2 text-xs text-slate-400">
                                                {formatDateTime(history.createdAt)}
                                            </p>

                                        </div>

                                    </li>
                                );
                            })}

                        </ol>

                    )}

                </div>

                {/* Quantidade de atividades registradas */}
                <div className="border-t border-slate-200 px-5 py-4 text-sm text-slate-500">

                    {domain.histories.length}{' '}

                    {domain.histories.length === 1
                        ? 'atividade registrada'
                        : 'atividades registradas'}

                </div>

            </section>

        </div>
    );
}