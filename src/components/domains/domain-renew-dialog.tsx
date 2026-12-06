'use client';

import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';

import {
    RefreshCw,
    X,
    CalendarDays,
    AlertCircle,
    Info,
    LoaderCircle,
} from 'lucide-react';

interface DomainRenewDialogProps {
    domainId: number;
    domainName: string;
    expiresAt: string;
}

export function DomainRenewDialog({
    domainId,
    domainName,
    expiresAt,
}: DomainRenewDialogProps) {

    const router = useRouter();

    const dialogRef = useRef<HTMLDialogElement>(null);

    const [newExpiresAt, setNewExpiresAt] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    // Formata a data atual sem alterações de fuso horário.
    const formattedExpiresAt = new Intl.DateTimeFormat(
        'pt-BR',
        { timeZone: 'UTC' }
    ).format(new Date(expiresAt));

    const currentDate = expiresAt.slice(0, 10);

    // Define a menor data permitida para renovação.
    const minimumDate = new Date(`${currentDate}T00:00:00Z`);

    minimumDate.setUTCDate(
        minimumDate.getUTCDate() + 1
    );

    const minExpiresAt = minimumDate
        .toISOString()
        .slice(0, 10);

    // Abre a janela e limpa os estados anteriores.
    function openDialog() {
        setError('');
        setNewExpiresAt('');

        dialogRef.current?.showModal();
    }

    // Impede o fechamento durante o envio.
    function closeDialog() {
        if (isSubmitting) return;

        dialogRef.current?.close();
    }

    // Envia a solicitação de renovação para a API.
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (isSubmitting) return;

        setError('');

        if (!newExpiresAt) {
            setError('Informe a nova data de vencimento.');
            return;
        }

        if (newExpiresAt <= currentDate) {
            setError(
                'A nova data deve ser posterior ao vencimento atual.'
            );
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch(
                `/api/domains/${domainId}/renew`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        expiresAt: newExpiresAt,
                    }),
                }
            );

            if (!response.ok) {
                const data = await response.json().catch(() => null);

                throw new Error(
                    data?.message ||
                    'Não foi possível renovar o domínio.'
                );
            }

            // Fecha a janela após a renovação.
            dialogRef.current?.close();

            // Atualiza os dados e o histórico da página.
            router.refresh();

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : 'Ocorreu um erro inesperado.'
            );

        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <>

            {/* Botão de abertura */}
            <button
                type="button"
                onClick={openDialog}
                className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
                <RefreshCw className="h-4 w-4" />

                Renovar domínio
            </button>

            {/* Janela de renovação */}
            <dialog
                ref={dialogRef}
                aria-labelledby="renew-dialog-title"
                onCancel={(event) => {
                    if (isSubmitting) {
                        event.preventDefault();
                    }
                }}
                className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 shadow-xl backdrop:bg-slate-900/50"
            >

                <form onSubmit={handleSubmit}>

                    {/* Cabeçalho */}
                    <div className="flex items-start gap-3 border-b border-slate-200 p-6">

                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100">
                            <RefreshCw className="h-5 w-5 text-blue-600" />
                        </div>

                        <div className="flex-1">
                            <h2
                                id="renew-dialog-title"
                                className="text-lg font-semibold text-slate-900"
                            >
                                Renovar domínio
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Atualize o prazo de validade do domínio.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={closeDialog}
                            disabled={isSubmitting}
                            aria-label="Fechar janela"
                            className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 disabled:opacity-50"
                        >
                            <X className="h-5 w-5" />
                        </button>

                    </div>

                    {/* Conteúdo */}
                    <div className="space-y-5 p-6">

                        <div>
                            <p className="text-sm text-slate-500">
                                Domínio
                            </p>

                            <p className="mt-1 break-all font-semibold text-slate-900">
                                {domainName}
                            </p>
                        </div>

                        {/* Vencimento atual */}
                        <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">

                            <CalendarDays className="h-5 w-5 text-blue-600" />

                            <div>
                                <p className="text-sm text-slate-500">
                                    Vencimento atual
                                </p>

                                <p className="font-semibold text-slate-900">
                                    {formattedExpiresAt}
                                </p>
                            </div>

                        </div>

                        {/* Nova data */}
                        <div className="space-y-2">

                            <label
                                htmlFor={`renew-date-${domainId}`}
                                className="block text-sm font-medium text-slate-700"
                            >
                                Nova data de vencimento *
                            </label>

                            <input
                                id={`renew-date-${domainId}`}
                                type="date"
                                required
                                min={minExpiresAt}
                                value={newExpiresAt}
                                disabled={isSubmitting}
                                onChange={(event) => {
                                    setNewExpiresAt(event.target.value);
                                    setError('');
                                }}
                                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-50"
                            />

                        </div>

                        {/* Informação sobre o histórico */}
                        <div className="flex items-start gap-2 rounded-lg bg-blue-50 p-4 text-sm text-blue-700">

                            <Info className="mt-0.5 h-4 w-4 shrink-0" />

                            <p>
                                A renovação será registrada automaticamente
                                no histórico de atividades.
                            </p>

                        </div>

                        {/* Mensagem de erro */}
                        {error && (
                            <div
                                role="alert"
                                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                            >
                                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />

                                <p>{error}</p>
                            </div>
                        )}

                    </div>

                    {/* Rodapé */}
                    <div className="flex flex-col-reverse gap-3 border-t border-slate-200 p-6 sm:flex-row sm:justify-end">

                        <button
                            type="button"
                            onClick={closeDialog}
                            disabled={isSubmitting}
                            className="cursor-pointer rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting || !newExpiresAt}
                            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            {isSubmitting ? (
                                <LoaderCircle className="h-4 w-4 animate-spin" />
                            ) : (
                                <RefreshCw className="h-4 w-4" />
                            )}

                            {isSubmitting
                                ? 'Renovando...'
                                : 'Confirmar renovação'}

                        </button>

                    </div>

                </form>

            </dialog>

        </>
    );
}