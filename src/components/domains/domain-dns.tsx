'use client';

import { useState } from 'react';

import {
    Server,
    RefreshCw,
    Loader2,
    AlertCircle,
} from 'lucide-react';

import type { dnsService } from '@/services/dns.service';

type DnsResult = Awaited<
    ReturnType<typeof dnsService.lookup>
>;

interface DomainDnsProps {
    domainId: number;
}

const recordDescriptions = {
    A: 'Endereço IPv4',
    AAAA: 'Endereço IPv6',
    MX: 'Servidores de e-mail',
    NS: 'Servidores de nomes',
    TXT: 'Registros de texto',
    CNAME: 'Alias do domínio',
    SOA: 'Informações da zona DNS',
};

const statusConfig = {
    FOUND: {
        label: 'Encontrado',
        className: 'bg-green-100 text-green-700',
    },
    NOT_FOUND: {
        label: 'Ausente',
        className: 'bg-slate-100 text-slate-600',
    },
    ERROR: {
        label: 'Erro na consulta',
        className: 'bg-red-100 text-red-700',
    },
};

function formatDateTime(date: string) {
    return new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'medium',
        timeZone: 'America/Sao_Paulo',
    }).format(new Date(date));
}

export function DomainDns({ domainId }: DomainDnsProps) {
    const [result, setResult] = useState<DnsResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleLookup() {
        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await fetch(
                `/api/domains/${domainId}/dns`,
                {
                    method: 'GET',
                    cache: 'no-store',
                    signal: AbortSignal.timeout(15000),
                }
            );

            if (!response.ok) {
                const data = await response.json().catch(() => null);

                throw new Error(
                    data?.message ??
                    'Não foi possível consultar os registros DNS.'
                );
            }

            const data: DnsResult = await response.json();

            setResult(data);
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.name === 'TimeoutError'
                        ? 'Tempo limite da consulta excedido.'
                        : error.message
                    : 'Ocorreu um erro inesperado.'
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <section
            className="min-w-0 rounded-xl border border-slate-200 bg-white shadow-sm"
            aria-busy={isLoading}
        >
            <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100">
                        <Server
                            className="h-5 w-5 text-blue-600"
                            aria-hidden="true"
                        />
                    </div>

                    <div>
                        <h2 className="font-semibold text-slate-900">
                            Diagnóstico DNS
                        </h2>

                        <p className="text-sm text-slate-500">
                            Consulte os registros DNS do domínio.
                        </p>
                    </div>

                </div>

                <button
                    type="button"
                    onClick={handleLookup}
                    disabled={isLoading}
                    className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                    {isLoading ? (
                        <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                        />
                    ) : (
                        <RefreshCw
                            className="h-4 w-4"
                            aria-hidden="true"
                        />
                    )}

                    {isLoading
                        ? 'Consultando...'
                        : result
                            ? 'Consultar novamente'
                            : 'Consultar DNS'}
                </button>

            </div>

            <div className="space-y-5 p-4 sm:p-6">

                {isLoading && (
                    <div
                        role="status"
                        className="flex flex-col items-center gap-3 py-8 text-center"
                    >
                        <Loader2
                            className="h-8 w-8 animate-spin text-blue-600"
                            aria-hidden="true"
                        />

                        <p className="text-sm text-slate-500">
                            Consultando os servidores DNS...
                        </p>
                    </div>
                )}

                {error && (
                    <div
                        role="alert"
                        className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    >
                        <AlertCircle
                            className="h-5 w-5 shrink-0"
                            aria-hidden="true"
                        />

                        <p>{error}</p>
                    </div>
                )}

                {!result && !isLoading && !error && (
                    <div className="flex flex-col items-center gap-3 py-8 text-center">

                        <Server
                            className="h-10 w-10 text-slate-300"
                            aria-hidden="true"
                        />

                        <h3 className="font-medium text-slate-900">
                            Nenhuma consulta realizada
                        </h3>

                        <p className="max-w-md text-sm text-slate-500">
                            Clique em Consultar DNS para verificar os
                            registros e configurações do domínio.
                        </p>

                    </div>
                )}

                {result && (
                    <>
                        <div
                            role="status"
                            className="grid grid-cols-2 gap-3 sm:grid-cols-4"
                        >
                            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                                <p className="text-xs text-slate-500">
                                    Consultados
                                </p>

                                <p className="mt-1 text-2xl font-bold text-slate-900">
                                    {result.summary.total}
                                </p>
                            </div>

                            <div className="rounded-lg border border-green-200 bg-green-50 p-3">
                                <p className="text-xs text-green-700">
                                    Encontrados
                                </p>

                                <p className="mt-1 text-2xl font-bold text-green-700">
                                    {result.summary.found}
                                </p>
                            </div>

                            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                                <p className="text-xs text-slate-500">
                                    Ausentes
                                </p>

                                <p className="mt-1 text-2xl font-bold text-slate-700">
                                    {result.summary.notFound}
                                </p>
                            </div>

                            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                                <p className="text-xs text-slate-500">
                                    Erros
                                </p>

                                <p className={`mt-1 text-2xl font-bold ${result.summary.errors > 0
                                        ? 'text-red-600'
                                        : 'text-slate-700'
                                    }`}>
                                    {result.summary.errors}
                                </p>
                            </div>
                        </div>

                        <ul className="space-y-3">

                            {result.records.map((record) => {
                                const status = statusConfig[record.status];

                                return (
                                    <li
                                        key={record.type}
                                        className="min-w-0 rounded-lg border border-slate-200 p-4"
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-2">

                                            <div className="flex flex-wrap items-center gap-2">

                                                <span className="rounded-md bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-700">
                                                    {record.type}
                                                </span>

                                                <span className="text-sm text-slate-600">
                                                    {recordDescriptions[record.type]}
                                                </span>

                                            </div>

                                            <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}>
                                                {status.label}
                                            </span>

                                        </div>

                                        {record.values.length > 0 ? (
                                            <ul className="mt-3 space-y-2 rounded-lg bg-slate-50 p-3">

                                                {record.values.map((value, index) => (
                                                    <li
                                                        key={`${record.type}-${index}`}
                                                        className="break-all font-mono text-xs leading-relaxed text-slate-700"
                                                    >
                                                        {value}
                                                    </li>
                                                ))}

                                            </ul>
                                        ) : (
                                            <p className="mt-3 text-sm text-slate-500">
                                                {record.error ??
                                                    'Nenhum registro encontrado.'}
                                            </p>
                                        )}

                                    </li>
                                );
                            })}

                        </ul>

                        <p className="text-xs text-slate-500">
                            A ausência de um registro DNS não indica
                            necessariamente um problema de configuração.
                        </p>
                    </>
                )}

            </div>

            {result && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-5 py-4 text-xs text-slate-500">

                    <span>
                        Última consulta: {formatDateTime(result.checkedAt)}
                    </span>

                    <span>
                        Tempo de execução: {result.durationMs} ms
                    </span>

                </div>
            )}

        </section>
    );
}