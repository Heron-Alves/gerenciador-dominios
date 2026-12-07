import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';

import { domainService } from '@/services/domain.service';
import { registrarService } from '@/services/registrar.service';
import { DomainForm } from '@/components/domains/domain-form';
import { requirePageSession } from '@/lib/session';

// Garante que os dados sejam consultados a cada requisição.
export const dynamic = 'force-dynamic';

interface EditDomainPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditDomainPage({
    params,
}: EditDomainPageProps) {

    // Exige uma sessão válida.
    await requirePageSession();

    // Obtém e valida o identificador do domínio.
    const { id } = await params;
    const domainId = Number(id);

    if (
        !/^\d+$/.test(id) ||
        !Number.isInteger(domainId) ||
        domainId <= 0 ||
        domainId > 2147483647
    ) {
        notFound();
    }

    // Busca o domínio e as registradoras simultaneamente.
    const [domain, registrars] = await Promise.all([
        domainService.findById(domainId),
        registrarService.findAll(),
    ]);

    // Retorna a página 404 caso o domínio não exista.
    if (!domain) {
        notFound();
    }

    // Prepara os dados para preenchimento do formulário.
    const formDomain = {
        id: domain.id,
        name: domain.name,
        registrarId: domain.registrarId,

        registeredAt:
            domain.registeredAt?.toISOString() ?? null,

        expiresAt: domain.expiresAt.toISOString(),

        autoRenew: domain.autoRenew,
        notes: domain.notes,
    };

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
                    Editar domínio
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Atualize as informações de {domain.name}.
                </p>
            </div>

            {/* Reutiliza o formulário no modo de edição */}
            <DomainForm
                registrars={registrars}
                domain={formDomain}
            />

        </div>
    );
}