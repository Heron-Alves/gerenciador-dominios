'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';

import {
    Globe,
    ShieldCheck,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    Loader2,
    AlertCircle,
} from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setError('');
        setLoading(true);

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || 'Não foi possível entrar.');
                return;
            }

            router.replace('/');
            router.refresh();

        } catch {
            setError('Erro de conexão. Tente novamente.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="flex min-h-dvh flex-col items-center justify-center bg-slate-950 px-4 py-4">

            {/* IDENTIDADE VISUAL */}

            <div className="mb-4 flex items-center gap-3 text-white">

                <Globe className="h-8 w-8 text-blue-400" />

                <span className="text-2xl font-bold tracking-tight">
                    Domain Manager
                </span>

            </div>

            {/* CARD DE LOGIN */}

            <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:p-6">

                {/* CABEÇALHO */}

                <div className="mb-5 text-center">

                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">

                        <ShieldCheck className="h-6 w-6 text-blue-600" />

                    </div>

                    <h1 className="text-2xl font-bold text-slate-900">
                        Bem-vindo de volta
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Acesse sua conta para gerenciar seus domínios.
                    </p>

                </div>

                {/* FORMULÁRIO */}

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* E-MAIL */}

                    <div>

                        <label
                            htmlFor="email"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            E-mail
                        </label>

                        <div className="relative">

                            <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                placeholder="Digite seu e-mail"
                                autoComplete="username"
                                required
                                disabled={loading}
                                className="w-full rounded-lg border border-slate-300 py-2.5 pl-11 pr-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>

                    </div>

                    {/* SENHA */}

                    <div>

                        <label
                            htmlFor="password"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            Senha
                        </label>

                        <div className="relative">

                            <LockKeyhole className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                placeholder="Digite sua senha"
                                autoComplete="current-password"
                                required
                                disabled={loading}
                                className="w-full rounded-lg border border-slate-300 py-2.5 pl-11 pr-12 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={
                                    showPassword
                                        ? 'Ocultar senha'
                                        : 'Mostrar senha'
                                }
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                            >

                                {showPassword ? (
                                    <EyeOff className="h-5 w-5" />
                                ) : (
                                    <Eye className="h-5 w-5" />
                                )}

                            </button>

                        </div>

                    </div>

                    {/* MENSAGEM DE ERRO */}

                    {error && (
                        <div
                            role="alert"
                            className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-2.5 text-sm text-red-700"
                        >

                            <AlertCircle className="h-5 w-5 shrink-0" />

                            {error}

                        </div>
                    )}

                    {/* BOTÃO DE LOGIN */}

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >

                        {loading ? (
                            <>
                                <Loader2 className="h-5 w-5 animate-spin" />
                                Autenticando...
                            </>
                        ) : (
                            'Entrar no sistema'
                        )}

                    </button>

                </form>

                {/* RODAPÉ INTERNO */}

                <div className="mt-5 flex items-center justify-center gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500">

                    <ShieldCheck className="h-4 w-4" />

                    Acesso administrativo

                </div>

            </div>

            {/* RODAPÉ EXTERNO */}

            <footer className="mt-4 text-center text-xs text-slate-400">

                Domain Manager • Gerenciamento de domínios

            </footer>

        </main>
    );
}