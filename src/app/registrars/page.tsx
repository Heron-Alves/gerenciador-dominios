import Link from 'next/link';
import { Building2, Plus } from 'lucide-react';
import { registrarService } from '@/services/registrar.service';
import { RegistrarTable } from '@/components/registrars/registrar-table';
import { requirePageSession } from '@/lib/session';

export const dynamic = 'force-dynamic';

export default async function RegistrarsPage() {

    // Exige uma sessão válida.
    await requirePageSession();

    const registrars = await registrarService.findAll();

    return (
        <div className="space-y-6">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Registradoras
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Gerencie suas registradoras de domínios em um único lugar.
                    </p>
                </div>

                <Link
                    href="/registrars/new"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                    <Plus className="h-5 w-5" />

                    Nova registradora
                </Link>

            </div>

            <section className="rounded-xl border border-slate-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-slate-200 p-5">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100">
                        <Building2 className="h-5 w-5 text-blue-600" />
                    </div>

                    <div>
                        <h2 className="font-semibold text-slate-900">
                            Registradoras cadastradas
                        </h2>

                        <p className="text-sm text-slate-500">
                            Consulte e gerencie seus registros.
                        </p>
                    </div>

                </div>

                <RegistrarTable registrars={registrars} />

            </section>

        </div>
    );
}