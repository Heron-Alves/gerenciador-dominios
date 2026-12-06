'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    Trash2,
    X,
    TriangleAlert,
    LoaderCircle,
} from 'lucide-react';

interface DomainDeleteDialogProps {
    domainId: number;
    domainName: string;
}

export function DomainDeleteDialog({
    domainId,
    domainName,
}: DomainDeleteDialogProps) {

    const router = useRouter();

    const dialogRef = useRef<HTMLDialogElement>(null);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    // Abre o modal de confirmação.
    function openDialog() {
        setError('');
        dialogRef.current?.showModal();
    }

    // Impede o fechamento durante a exclusão.
    function closeDialog() {
        if (!isSubmitting) {
            dialogRef.current?.close();
        }
    }

    // Solicita a exclusão do domínio pela API.
    async function handleDelete() {

        if (isSubmitting) return;

        setIsSubmitting(true);
        setError('');

        try {
            const response = await fetch(
                `/api/domains/${domainId}`,
                {
                    method: 'DELETE',
                }
            );

            if (!response.ok) {

                const data = await response.json().catch(
                    () => null
                );

                throw new Error(
                    data?.message ||
                    'Não foi possível excluir o domínio.'
                );
            }

            dialogRef.current?.close();

            router.replace('/domains');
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

            {/* Botão de exclusão */}
            <button
                type="button"
                onClick={openDialog}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
            >
                <Trash2 className="h-4 w-4" />

                Excluir domínio
            </button>

            {/* Modal de confirmação */}
            <dialog
                ref={dialogRef}
                aria-labelledby="delete-domain-title"
                onCancel={(event) => {
                    if (isSubmitting) {
                        event.preventDefault();
                    }
                }}
                className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-0 shadow-xl backdrop:bg-slate-900/50"
            >

                {/* Cabeçalho */}
                <div className="flex items-start gap-3 border-b border-slate-200 p-6">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100">

                        <Trash2 className="h-5 w-5 text-red-600" />

                    </div>

                    <div className="flex-1">

                        <h2
                            id="delete-domain-title"
                            className="text-lg font-semibold text-slate-900"
                        >
                            Excluir domínio
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Esta ação não poderá ser desfeita.
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={closeDialog}
                        disabled={isSubmitting}
                        aria-label="Fechar modal"
                        className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 disabled:opacity-50"
                    >
                        <X className="h-5 w-5" />
                    </button>

                </div>

                {/* Conteúdo */}
                <div className="space-y-5 p-6">

                    <p className="text-sm text-slate-600">
                        Tem certeza de que deseja excluir o domínio abaixo?
                    </p>

                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">

                        <p className="text-sm text-slate-500">
                            Domínio
                        </p>

                        <p className="mt-1 break-all font-semibold text-slate-900">
                            {domainName}
                        </p>

                    </div>

                    {/* Aviso de exclusão permanente */}
                    <div className="flex items-start gap-3 rounded-lg bg-red-50 p-4">

                        <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />

                        <p className="text-sm leading-relaxed text-red-700">
                            O domínio e seu histórico de atividades
                            serão excluídos permanentemente do sistema.
                        </p>

                    </div>

                    {/* Mensagem de erro */}
                    {error && (
                        <div
                            role="alert"
                            className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                        >
                            {error}
                        </div>
                    )}

                </div>

                {/* Rodapé */}
                <div className="flex flex-col-reverse gap-3 border-t border-slate-200 p-6 sm:flex-row sm:justify-end">

                    <button
                        type="button"
                        onClick={closeDialog}
                        disabled={isSubmitting}
                        className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg border border-slate-200 px-4 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50"
                    >
                        Cancelar
                    </button>

                    <button
                        type="button"
                        onClick={handleDelete}
                        disabled={isSubmitting}
                        className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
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