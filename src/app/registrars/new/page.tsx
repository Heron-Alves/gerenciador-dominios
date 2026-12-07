import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { RegistrarForm } from '@/components/registrars/registrar-form';
import { requirePageSession } from '@/lib/session';

export default async function NewRegistrarPage() {

    // Exige uma sessão válida.
    await requirePageSession();

    return (
        <div className="space-y-6">

            <Link
                href="/registrars"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-blue-600"
            >
                <ArrowLeft className="h-4 w-4" />
                Voltar para registradoras
            </Link>

            <div>
                <h1 className="text-2xl font-bold text-slate-900">
                    Nova registradora
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Cadastre uma nova registradora de domínios.
                </p>
            </div>

            <RegistrarForm />

        </div>
    );
}