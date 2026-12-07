import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { registrarService } from '@/services/registrar.service';
import { DomainForm } from '@/components/domains/domain-form';
import { requirePageSession } from '@/lib/session';

// Garante que as registradoras estejam sempre atualizadas.
export const dynamic = 'force-dynamic';

export default async function NewDomainPage() {

    // Exige uma sessão válida.
    await requirePageSession();

    // Busca as registradoras disponíveis para o cadastro.
    const registrars = await registrarService.findAll();

    return (
        <div className="space-y-6">

            {/* Navegação de retorno */}
            <Link
                href="/domains"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-blue-600"
            >
                <ArrowLeft className="h-4 w-4" />

                Voltar para domínios
            </Link>

            {/* Cabeçalho da página */}
            <div>
                <h1 className="text-2xl font-bold text-slate-900">
                    Novo domínio
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Cadastre um novo domínio para acompanhar seus vencimentos.
                </p>
            </div>

            {/* Formulário de cadastro de domínio */}
            <DomainForm registrars={registrars} />

        </div>
    );
}