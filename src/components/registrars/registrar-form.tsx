'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    Building2,
    Save,
    LoaderCircle,
    AlertCircle,
} from 'lucide-react';

import { registrarSchema } from '@/schemas/registrar.schema';

interface RegistrarFormProps {
    registrar?: {
        id: number;
        name: string;
        website: string | null;
    };
}

export function RegistrarForm({
    registrar,
}: RegistrarFormProps) {
    const router = useRouter();

    const isEditing = Boolean(registrar);

    const [name, setName] = useState(
        registrar?.name ?? ''
    );

    const [website, setWebsite] = useState(
        registrar?.website ?? ''
    );

    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (isSubmitting) return;

        setError('');

        const validation = registrarSchema.safeParse({
            name,
            website,
        });

        if (!validation.success) {
            setError(
                validation.error.issues[0]?.message ??
                'Verifique os dados informados.'
            );

            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch(
                registrar
                    ? `/api/registrars/${registrar.id}`
                    : '/api/registrars',
                {
                    method: isEditing ? 'PUT' : 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(validation.data),
                }
            );

            if (!response.ok) {
                const data = await response.json().catch(
                    () => null
                );

                throw new Error(
                    data?.message ??
                    'Não foi possível salvar a registradora.'
                );
            }

            router.push('/registrars');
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
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

            <div className="flex items-center gap-3 border-b border-slate-200 p-5">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <Building2 className="h-5 w-5" />
                </div>

                <div>
                    <h2 className="font-semibold text-slate-900">
                        Informações da registradora
                    </h2>

                    <p className="text-sm text-slate-500">
                        Preencha os dados abaixo.
                    </p>
                </div>

            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-6 p-6"
            >

                {error && (
                    <div
                        role="alert"
                        className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    >
                        <AlertCircle className="h-5 w-5 shrink-0" />

                        <span>{error}</span>
                    </div>
                )}

                <div className="grid gap-6 md:grid-cols-2">

                    <div className="space-y-2">

                        <label
                            htmlFor="name"
                            className="block text-sm font-medium text-slate-700"
                        >
                            Nome da registradora *
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={name}
                            onChange={(event) =>
                                setName(event.target.value)
                            }
                            placeholder="Ex.: Registro.br"
                            required
                            minLength={2}
                            maxLength={100}
                            disabled={isSubmitting}
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
                        />

                    </div>

                    <div className="space-y-2">

                        <label
                            htmlFor="website"
                            className="block text-sm font-medium text-slate-700"
                        >
                            Website
                        </label>

                        <input
                            id="website"
                            name="website"
                            type="url"
                            value={website}
                            onChange={(event) =>
                                setWebsite(event.target.value)
                            }
                            placeholder="https://exemplo.com.br"
                            maxLength={255}
                            disabled={isSubmitting}
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
                        />

                        <p className="text-xs text-slate-500">
                            Campo opcional. Informe a URL completa.
                        </p>

                    </div>

                </div>

                <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">

                    <Link
                        href="/registrars"
                        className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                    >
                        Cancelar
                    </Link>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >

                        {isSubmitting ? (
                            <LoaderCircle className="h-4 w-4 animate-spin" />
                        ) : (
                            <Save className="h-4 w-4" />
                        )}

                        {isSubmitting
                            ? 'Salvando...'
                            : isEditing
                                ? 'Salvar alterações'
                                : 'Cadastrar registradora'}

                    </button>

                </div>

            </form>

        </div>
    );
}