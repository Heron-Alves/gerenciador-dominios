'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function Error({
    error,
    reset,
}: ErrorProps) {

    // Registra o erro para auxiliar na identificação de falhas.
    useEffect(() => {
        console.error('Erro ao carregar a página:', error);
    }, [error]);

    return (
        <div className="flex min-h-[60vh] items-center justify-center">

            <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">

                {/* Ícone de alerta */}
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">

                    <AlertTriangle
                        className="h-8 w-8 text-red-600"
                        aria-hidden="true"
                    />

                </div>

                {/* Mensagem de erro */}
                <h2 className="text-xl font-semibold text-slate-900">
                    Não foi possível carregar os dados
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    Ocorreu um erro inesperado.
                    Tente novamente em alguns instantes.
                </p>

                {/* Permite tentar carregar a página novamente */}
                <button
                    type="button"
                    onClick={reset}
                    className="mx-auto mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                    <RefreshCw
                        className="h-4 w-4"
                        aria-hidden="true"
                    />

                    Tentar novamente
                </button>

            </div>

        </div>
    );
}