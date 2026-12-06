'use client';

import Link from 'next/link';
import { Globe, Save, LoaderCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';

interface DomainFormProps {
    registrars: {
        id: number;
        name: string;
    }[];

    domain?: {
        id: number;
        name: string;
        registrarId: number;
        registeredAt: string | null;
        expiresAt: string;
        autoRenew: boolean;
        notes: string | null;
    };
}

// Define o estilo padrão dos campos do formulário.
const fieldClass =
    'w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60';

const labelClass =
    'mb-2 block text-sm font-medium text-slate-700';

export function DomainForm({
    registrars,
    domain,
}: DomainFormProps) {

    const router = useRouter();

    // Controla o estado de salvamento e as mensagens de erro.
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');

    // Identifica se o formulário está no modo de edição.
    const isEditing = Boolean(domain);

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (isSaving) return;

        setError('');
        setIsSaving(true);

        const formData = new FormData(event.currentTarget);

        // Prepara os dados enviados para a API.
        const data = {
            name: String(formData.get('name') ?? '').trim(),

            registrarId: Number(
                formData.get('registrarId')
            ),

            registeredAt:
                String(formData.get('registeredAt') ?? '') ||
                undefined,

            expiresAt: String(
                formData.get('expiresAt') ?? ''
            ),

            autoRenew: formData.get('autoRenew') === 'on',

            notes:
                String(formData.get('notes') ?? '').trim() ||
                undefined,
        };

        try {

            // Define a rota e o método conforme a operação.
            const url = domain
                ? `/api/domains/${domain.id}`
                : '/api/domains';

            const response = await fetch(url, {
                method: isEditing ? 'PUT' : 'POST',

                headers: {
                    'Content-Type': 'application/json',
                },

                body: JSON.stringify(data),
            });

            // Trata os erros retornados pela API.
            if (!response.ok) {
                const result = await response.json().catch(
                    () => null
                );

                const fieldErrors = result?.errors?.fieldErrors;

                const messages = fieldErrors
                    ? Object.values(fieldErrors).flat().join(' ')
                    : '';

                throw new Error(
                    messages ||
                    result?.message ||
                    'Não foi possível salvar o domínio.'
                );
            }

            // Retorna para a listagem após salvar.
            router.push('/domains');
            router.refresh();

        } catch (error) {

            setError(
                error instanceof Error
                    ? error.message
                    : 'Ocorreu um erro inesperado.'
            );

        } finally {
            setIsSaving(false);
        }
    }

    return (
        <section className="rounded-xl border border-slate-200 bg-white shadow-sm">

            {/* Cabeçalho do formulário */}
            <div className="flex items-center gap-3 border-b border-slate-200 p-5">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100">

                    <Globe className="h-5 w-5 text-blue-600" />

                </div>

                <div>
                    <h2 className="font-semibold text-slate-900">
                        Informações do domínio
                    </h2>

                    <p className="text-sm text-slate-500">
                        Preencha os dados abaixo.
                    </p>
                </div>

            </div>

            {/* Formulário de cadastro e edição */}
            <form
                onSubmit={handleSubmit}
                className="space-y-6 p-6"
            >

                {/* Mensagem de erro */}
                {error && (
                    <div
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    >
                        {error}
                    </div>
                )}

                {/* Aviso quando não existem registradoras */}
                {registrars.length === 0 && (
                    <div
                        role="alert"
                        className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
                    >
                        Cadastre uma registradora antes de adicionar um domínio.
                    </div>
                )}

                <fieldset
                    disabled={isSaving}
                    className="space-y-6"
                >

                    {/* Nome e registradora */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        <div>
                            <label
                                htmlFor="name"
                                className={labelClass}
                            >
                                Nome do domínio *
                            </label>

                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="exemplo.com.br"
                                defaultValue={domain?.name ?? ''}
                                maxLength={253}
                                required
                                className={fieldClass}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="registrarId"
                                className={labelClass}
                            >
                                Registradora *
                            </label>

                            <select
                                id="registrarId"
                                name="registrarId"
                                defaultValue={domain?.registrarId ?? ''}
                                required
                                className={fieldClass}
                            >
                                <option value="" disabled>
                                    Selecione uma registradora
                                </option>

                                {registrars.map((registrar) => (
                                    <option
                                        key={registrar.id}
                                        value={registrar.id}
                                    >
                                        {registrar.name}
                                    </option>
                                ))}

                            </select>
                        </div>

                    </div>

                    {/* Datas de registro e vencimento */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        <div>
                            <label
                                htmlFor="registeredAt"
                                className={labelClass}
                            >
                                Data de registro
                            </label>

                            <input
                                id="registeredAt"
                                name="registeredAt"
                                type="date"
                                defaultValue={
                                    domain?.registeredAt?.slice(0, 10) ?? ''
                                }
                                className={fieldClass}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="expiresAt"
                                className={labelClass}
                            >
                                Data de vencimento *
                            </label>

                            <input
                                id="expiresAt"
                                name="expiresAt"
                                type="date"
                                defaultValue={
                                    domain?.expiresAt.slice(0, 10) ?? ''
                                }
                                required
                                className={fieldClass}
                            />
                        </div>

                    </div>

                    {/* Configuração de renovação automática */}
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">

                        <label className="flex cursor-pointer items-center gap-4">

                            <input
                                type="checkbox"
                                name="autoRenew"
                                defaultChecked={domain?.autoRenew ?? false}
                                className="peer sr-only"
                            />

                            <span className="relative h-6 w-11 shrink-0 rounded-full bg-slate-300 transition-colors after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-blue-600 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500" />

                            <span>
                                <span className="block text-sm font-medium text-slate-700">
                                    Renovação automática
                                </span>

                                <span className="block text-xs text-slate-500">
                                    Indique se a renovação está habilitada na registradora.
                                </span>
                            </span>

                        </label>

                    </div>

                    {/* Observações adicionais */}
                    <div>
                        <label
                            htmlFor="notes"
                            className={labelClass}
                        >
                            Observações
                        </label>

                        <textarea
                            id="notes"
                            name="notes"
                            rows={4}
                            defaultValue={domain?.notes ?? ''}
                            placeholder="Adicione informações relevantes sobre o domínio..."
                            className={`${fieldClass} resize-y`}
                        />
                    </div>

                </fieldset>

                <p className="text-xs text-slate-500">
                    * Campos de preenchimento obrigatório.
                </p>

                {/* Ações do formulário */}
                <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-5">

                    <Link
                        href="/domains"
                        className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
                    >
                        Cancelar
                    </Link>

                    <button
                        type="submit"
                        disabled={isSaving || registrars.length === 0}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >

                        {isSaving ? (
                            <LoaderCircle className="h-4 w-4 animate-spin" />
                        ) : (
                            <Save className="h-4 w-4" />
                        )}

                        {isSaving
                            ? 'Salvando...'
                            : isEditing
                                ? 'Salvar alterações'
                                : 'Cadastrar domínio'}

                    </button>

                </div>

            </form>

        </section>
    );
}