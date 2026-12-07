import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { registrarService } from '@/services/registrar.service';
import { RegistrarForm } from '@/components/registrars/registrar-form';
import { requirePageSession } from '@/lib/session';
export const dynamic = 'force-dynamic';

interface EditRegistrarPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditRegistrarPage({
    params,
}: EditRegistrarPageProps) {

    // Exige uma sessão válida.
    await requirePageSession();

    const { id } = await params;
    const registrarId = Number(id);

    if (
        !/^\d+$/.test(id) ||
        !Number.isSafeInteger(registrarId) ||
        registrarId <= 0 ||
        registrarId > 2147483647
    ) {
        notFound();
    }

    const registrar = await registrarService.findById(
        registrarId
    );

    if (!registrar) {
        notFound();
    }

    return (
        <div className="space-y-6">

            <Link
                href="/registrars"
                className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-blue-600"
            >
                <ArrowLeft className="h-4 w-4" />
                Voltar para registradoras
            </Link>

            <div>
                <h1 className="text-2xl font-bold text-slate-900">
                    Editar registradora
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Atualize as informações de {registrar.name}.
                </p>
            </div>

            <RegistrarForm
                registrar={{
                    id: registrar.id,
                    name: registrar.name,
                    website: registrar.website,
                }}
            />

        </div>
    );
}