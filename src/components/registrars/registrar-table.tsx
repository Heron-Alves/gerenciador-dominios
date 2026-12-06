import Link from 'next/link';
import {
    Building2,
    ExternalLink,
    Pencil,
} from 'lucide-react';

import type { registrarService } from '@/services/registrar.service';
import { RegistrarDeleteDialog } from '@/components/registrars/registrar-delete-dialog';

type Registrar = Awaited<
    ReturnType<typeof registrarService.findAll>
>[number];

interface RegistrarTableProps {
    registrars: Registrar[];
}

export function RegistrarTable({
    registrars,
}: RegistrarTableProps) {

    if (registrars.length === 0) {
        return (
            <div className="flex flex-col items-center gap-3 p-12 text-center">

                <Building2 className="h-10 w-10 text-slate-300" />

                <h3 className="font-semibold text-slate-900">
                    Nenhuma registradora encontrada
                </h3>

                <p className="text-sm text-slate-500">
                    Cadastre uma registradora para começar.
                </p>

            </div>
        );
    }

    return (
        <>
            <div className="overflow-x-auto">

                <table className="w-full whitespace-nowrap text-left text-sm">

                    <thead className="bg-slate-50 text-slate-600">

                        <tr>
                            <th className="px-5 py-4 font-medium">
                                Registradora
                            </th>

                            <th className="px-5 py-4 font-medium">
                                Website
                            </th>

                            <th className="px-5 py-4 font-medium">
                                Domínios vinculados
                            </th>

                            <th className="px-5 py-4 font-medium">
                                Situação
                            </th>

                            <th className="px-5 py-4 text-center font-medium">
                                Ações
                            </th>
                        </tr>

                    </thead>

                    <tbody className="divide-y divide-slate-100">

                        {registrars.map((registrar) => {

                            const domainCount =
                                registrar._count.domains;

                            const safeWebsite =
                                registrar.website &&
                                    /^https?:\/\//i.test(registrar.website)
                                    ? registrar.website
                                    : null;

                            return (
                                <tr
                                    key={registrar.id}
                                    className="transition-colors hover:bg-slate-50"
                                >

                                    <td className="px-5 py-4">

                                        <div className="flex items-center gap-3 font-medium text-slate-900">

                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50">

                                                <Building2 className="h-4 w-4 text-blue-600" />

                                            </div>

                                            {registrar.name}

                                        </div>

                                    </td>

                                    <td className="px-5 py-4">

                                        {safeWebsite ? (
                                            <a
                                                href={safeWebsite}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-blue-600 hover:underline"
                                            >
                                                {safeWebsite}

                                                <ExternalLink className="h-3.5 w-3.5" />

                                            </a>
                                        ) : (
                                            <span className="text-slate-400">
                                                Não informado
                                            </span>
                                        )}

                                    </td>

                                    <td className="px-5 py-4">

                                        <span className="inline-flex rounded-lg bg-slate-100 px-3 py-1 font-medium text-slate-700">

                                            {domainCount}{' '}

                                            {domainCount === 1
                                                ? 'domínio'
                                                : 'domínios'}

                                        </span>

                                    </td>

                                    <td className="px-5 py-4">

                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${domainCount > 0
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-slate-100 text-slate-600'
                                                }`}
                                        >

                                            {domainCount > 0
                                                ? 'Em utilização'
                                                : 'Sem vínculos'}

                                        </span>

                                    </td>

                                    <td className="px-5 py-4">

                                        <div className="flex items-center justify-center gap-2">

                                            <Link
                                                href={`/registrars/${registrar.id}/edit`}
                                                title="Editar registradora"
                                                aria-label={`Editar ${registrar.name}`}
                                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Link>

                                            <RegistrarDeleteDialog
                                                registrarId={registrar.id}
                                                registrarName={registrar.name}
                                                domainCount={domainCount}
                                            />

                                        </div>

                                    </td>

                                </tr>
                            );
                        })}

                    </tbody>

                </table>

            </div>

            <div className="border-t border-slate-200 px-5 py-4 text-sm text-slate-500">

                Exibindo {registrars.length}{' '}

                {registrars.length === 1
                    ? 'registradora'
                    : 'registradoras'}

            </div>
        </>
    );
}