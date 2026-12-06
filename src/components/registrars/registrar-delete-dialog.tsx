'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    Trash2,
    X,
    AlertTriangle,
    LoaderCircle,
} from 'lucide-react';

interface RegistrarDeleteDialogProps {
    registrarId: number;
    registrarName: string;
    domainCount?: number;
}

export function RegistrarDeleteDialog({
    registrarId,
    registrarName,
    domainCount = 0,
}: RegistrarDeleteDialogProps) {
    const router = useRouter();
    const dialogRef = useRef<HTMLDialogElement>(null);

    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const hasDomains = domainCount > 0;

    function openDialog() {
        setError('');
        dialogRef.current?.showModal();
    }

    function closeDialog() {
        if (isSubmitting) return;

        dialogRef.current?.close();
        setError('');
    }

    async function handleDelete() {
        if (isSubmitting || hasDomains) return;

        setError('');
        setIsSubmitting(true);

        try {
            const response = await fetch(
                `/api/registrars/${registrarId}`,
                {
                    method: 'DELETE',
                }
            );

            if (!response.ok) {
                const data = await response.json().catch(
                    () => null
                );

                throw new Error(
                    data?.message ??
                    'Não foi possível excluir a registradora.'
                );
            }

            dialogRef.current?.close();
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
            <button
                type="button"
                onClick={openDialog}
                title="Excluir registradora"
                aria-label={`Excluir ${registrarName}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 transition-colors hover:bg-red-100"
            >
                <Trash2 className="h-4 w-4" />
            </button>

            <dialog
                ref={dialogRef}
                onCancel={(event) => {
                    if (isSubmitting) {
                        event.preventDefault();
                    }
                }}
                className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl backdrop:bg-slate-900/50"
            >
                <div className="flex items-start gap-3 border-b border-slate-200 p-5">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                        <Trash2 className="h-5 w-5" />
                    </div>

                    <div className="flex-1">
                        <h2 className="text-lg font-semibold text-slate-900">
                            Excluir registradora
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Confirme a exclusão do registro.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={closeDialog}
                        disabled={isSubmitting}
                        aria-label="Fechar"
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    >
                        <X className="h-5 w-5" />
                    </button>

                </div>

                <div className="space-y-4 p-6">

                    <p className="text-sm text-slate-600">
                        Registradora:
                    </p>

                    <p className="font-semibold text-slate-900">
                        {registrarName}
                    </p>

                    <div
                        className={`flex items-start gap-3 rounded-lg p-4 text-sm ${hasDomains
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-red-50 text-red-700'
                            }`}
                    >
                        <AlertTriangle className="h-5 w-5 shrink-0" />

                        <span>
                            {hasDomains
                                ? 'Esta registradora possui domínios vinculados e não pode ser excluída.'
                                : 'Esta ação é permanente e não poderá ser desfeita.'}
                        </span>
                    </div>

                    {error && (
                        <div
                            role="alert"
                            className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                        >
                            {error}
                        </div>
                    )}

                </div>

                <div className="flex justify-end gap-3 border-t border-slate-200 p-5">

                    <button
                        type="button"
                        onClick={closeDialog}
                        disabled={isSubmitting}
                        className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                        Cancelar
                    </button>

                    <button
                        type="button"
                        onClick={handleDelete}
                        disabled={isSubmitting || hasDomains}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isSubmitting ? (
                            <LoaderCircle className="h-4 w-4 animate-spin" />
                        ) : (
                            <Trash2 className="h-4 w-4" />
                        )}

                        {isSubmitting
                            ? 'Excluindo...'
                            : 'Confirmar exclusão'}
                    </button>

                </div>
            </dialog>
        </>
    );
}