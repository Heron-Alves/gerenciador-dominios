'use client';

import { useState } from 'react';

import {
    ShieldCheck,
    ShieldAlert,
    Shield,
    RefreshCw,
    Loader2,
    AlertCircle,
} from 'lucide-react';

import type { SslResult } from '@/services/ssl.service';

interface DomainSslProps {
    domainId: number;
}

const statusConfig = {
    VALID: {
        label: 'Certificado válido',
        description: 'O certificado é confiável e corresponde ao domínio.',
        className: 'border-green-200 bg-green-50 text-green-700',
        icon: ShieldCheck,
    },
    EXPIRING_SOON: {
        label: 'Certificado próximo do vencimento',
        description: 'O certificado precisa ser renovado em breve.',
        className: 'border-amber-200 bg-amber-50 text-amber-700',
        icon: ShieldAlert,
    },
    EXPIRED: {
        label: 'Certificado vencido',
        description: 'O período de validade do certificado terminou.',
        className: 'border-red-200 bg-red-50 text-red-700',
        icon: ShieldAlert,
    },
    INVALID: {
        label: 'Certificado inválido',
        description: 'O certificado apresenta problemas de validação.',
        className: 'border-red-200 bg-red-50 text-red-700',
        icon: ShieldAlert,
    },
};

function formatDate(date: string) {
    return new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'short',
        timeZone: 'UTC',
    }).format(new Date(date));
}

function formatDateTime(date: string) {
    return new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'medium',
        timeZone: 'America/Sao_Paulo',
    }).format(new Date(date));
}

function formatRemainingDays(days: number) {
    if (days < 0) {
        return `Vencido há ${Math.abs(days)} ${Math.abs(days) === 1 ? 'dia' : 'dias'
            }`;
    }

    if (days === 0) {
        return 'Vence hoje';
    }

    return `${days} ${days === 1 ? 'dia' : 'dias'}`;
}

interface InfoFieldProps {
    label: string;
    value: string | null;
    monospace?: boolean;
}

function InfoField({
    label,
    value,
    monospace = false,
}: InfoFieldProps) {
    return (
        <div className="min-w-0">
            <dt className="text-sm text-slate-500">
                {label}
            </dt>

            <dd
                className={`mt-1 break-all text-sm font-medium text-slate-900 ${monospace ? 'font-mono' : ''
                    }`}
            >
                {value || 'Não informado'}
            </dd>
        </div>
    );
}

export function DomainSsl({ domainId }: DomainSslProps) {
    const [result, setResult] = useState<SslResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleCheck() {
        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await fetch(
                `/api/domains/${domainId}/ssl`,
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
                    'Não foi possível verificar o certificado.'
                );
            }

            const data: SslResult = await response.json();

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

    const status = result
        ? statusConfig[result.status]
        : null;

    const StatusIcon = status?.icon ?? Shield;

    return (
        <section
            className="min-w-0 rounded-xl border border-slate-200 bg-white shadow-sm"
            aria-busy={isLoading}
        >
            <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100">
                        <ShieldCheck
                            className="h-5 w-5 text-blue-600"
                            aria-hidden="true"
                        />
                    </div>

                    <div>
                        <h2 className="font-semibold text-slate-900">
                            Certificado SSL/TLS
                        </h2>

                        <p className="text-sm text-slate-500">
                            Verifique a segurança HTTPS do domínio.
                        </p>
                    </div>

                </div>

                <button
                    type="button"
                    onClick={handleCheck}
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
                        ? 'Verificando...'
                        : result
                            ? 'Verificar novamente'
                            : 'Verificar certificado'}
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
                            Verificando o certificado SSL/TLS...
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

                        <p className="break-words">{error}</p>
                    </div>
                )}

                {!result && !isLoading && !error && (
                    <div className="flex flex-col items-center gap-3 py-8 text-center">

                        <Shield
                            className="h-10 w-10 text-slate-300"
                            aria-hidden="true"
                        />

                        <h3 className="font-medium text-slate-900">
                            Nenhuma verificação realizada
                        </h3>

                        <p className="max-w-md text-sm text-slate-500">
                            Verifique a validade, a identidade e as
                            informações de segurança do certificado digital.
                        </p>

                    </div>
                )}

                {result && status && (
                    <>
                        <div
                            role="status"
                            className={`flex items-start gap-3 rounded-lg border p-4 ${status.className}`}
                        >
                            <StatusIcon
                                className="h-6 w-6 shrink-0"
                                aria-hidden="true"
                            />

                            <div>
                                <h3 className="font-semibold">
                                    {status.label}
                                </h3>

                                <p className="mt-1 text-sm">
                                    {status.description}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

                            <div className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 p-3">
                                <p className="text-xs text-slate-500">
                                    Validade restante do SSL
                                </p>

                                <p className={`mt-1 text-lg font-bold ${!result.isValid
                                        ? 'text-red-600'
                                        : result.status === 'EXPIRING_SOON'
                                            ? 'text-amber-600'
                                            : 'text-green-700'
                                    }`}>
                                    {formatRemainingDays(
                                        result.daysUntilExpiration
                                    )}
                                </p>
                            </div>

                            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                                <p className="text-xs text-slate-500">
                                    Protocolo
                                </p>

                                <p className="mt-1 text-lg font-bold text-slate-900">
                                    {result.connection.protocol ?? '—'}
                                </p>
                            </div>

                            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                                <p className="text-xs text-slate-500">
                                    Certificado confiável
                                </p>

                                <p className={`mt-1 text-lg font-bold ${result.isValid
                                        ? 'text-green-700'
                                        : 'text-red-600'
                                    }`}>
                                    {result.isValid ? 'Sim' : 'Não'}
                                </p>
                            </div>

                            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                                <p className="text-xs text-slate-500">
                                    Vencimento do SSL
                                </p>

                                <p className="mt-1 text-lg font-bold text-slate-900">
                                    {formatDate(result.certificate.validTo)}
                                </p>
                            </div>

                        </div>

                        <div className="rounded-lg border border-slate-200 p-4">

                            <h3 className="mb-4 font-semibold text-slate-900">
                                Informações do certificado
                            </h3>

                            <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <InfoField
                                    label="Domínio consultado"
                                    value={result.domain}
                                />

                                <InfoField
                                    label="Identidade do certificado"
                                    value={result.certificate.subject}
                                />

                                <InfoField
                                    label="Autoridade certificadora"
                                    value={result.certificate.issuer}
                                />

                                <InfoField
                                    label="Data de emissão"
                                    value={formatDate(
                                        result.certificate.validFrom
                                    )}
                                />

                                <InfoField
                                    label="Vencimento do certificado"
                                    value={formatDate(
                                        result.certificate.validTo
                                    )}
                                />

                                <InfoField
                                    label="Cifra criptográfica"
                                    value={result.connection.cipher}
                                />

                                <InfoField
                                    label="Número de série"
                                    value={result.certificate.serialNumber}
                                    monospace
                                />

                            </dl>

                        </div>

                        <div className="min-w-0 rounded-lg border border-slate-200 p-4">

                            <h3 className="font-semibold text-slate-900">
                                Fingerprint SHA-256
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                                Impressão digital do certificado.
                            </p>

                            <div className="mt-3 break-all rounded-lg bg-slate-50 p-3 font-mono text-xs leading-relaxed text-slate-700">
                                {result.certificate.fingerprint256 ??
                                    'Não disponível'}
                            </div>

                        </div>

                        {result.connection.authorizationError && (
                            <div className="rounded-lg border border-red-200 bg-red-50 p-4">

                                <h3 className="text-sm font-semibold text-red-700">
                                    Problema de validação
                                </h3>

                                <p className="mt-2 break-words text-sm text-red-700">
                                    {result.connection.authorizationError}
                                </p>

                            </div>
                        )}

                        {result.certificate.subjectAltName && (
                            <details className="rounded-lg border border-slate-200 p-4">

                                <summary className="cursor-pointer text-sm font-medium text-slate-900">
                                    Nomes alternativos do certificado (SAN)
                                </summary>

                                <p className="mt-3 break-all rounded-lg bg-slate-50 p-3 font-mono text-xs leading-relaxed text-slate-700">
                                    {result.certificate.subjectAltName}
                                </p>

                            </details>
                        )}

                        <p className="text-xs text-slate-500">
                            A validade do certificado SSL/TLS é independente
                            da data de vencimento do registro do domínio.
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