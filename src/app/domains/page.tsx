import Link from 'next/link';
import { Globe, Plus } from 'lucide-react';
import { domainService } from '@/services/domain.service';
import { registrarService } from '@/services/registrar.service';
import { DomainTable } from '@/components/domains/domain-table';
import { DomainFilters } from '@/components/domains/domain-filters';
import { domainFilterSchema } from '@/schemas/domain-filter.schema';
import { requirePageSession } from '@/lib/session';

// Garante que os dados sejam consultados a cada requisição.
export const dynamic = 'force-dynamic';

// Define os parâmetros de pesquisa recebidos pela URL.
interface DomainsPageProps {
    searchParams: Promise<{
        [key: string]: string | string[] | undefined;
    }>;
}

export default async function DomainsPage({
    searchParams,
}: DomainsPageProps) {

    // Exige uma sessão válida.
    await requirePageSession();

    // Obtém os parâmetros enviados pelo formulário.
    const params = await searchParams;

    // Remove parâmetros vazios antes da validação.
    const normalizedParams = Object.fromEntries(
        Object.entries(params).filter(
            ([, value]) =>
                typeof value === 'string' &&
                value.trim() !== ''
        )
    );

    // Valida os filtros utilizando o schema do Zod.
    const result = domainFilterSchema.safeParse(
        normalizedParams
    );

    // Utiliza os filtros padrão caso os parâmetros sejam inválidos.
    const filters = result.success
        ? result.data
        : domainFilterSchema.parse({});

    // Busca os domínios filtrados e as registradoras em paralelo.
    const [domains, registrars] = await Promise.all([
        domainService.findAll(filters),
        registrarService.findAll(),
    ]);

    return (
        <div className="space-y-6">

            {/* Cabeçalho da página */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Domínios
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Gerencie e acompanhe seus domínios em um único lugar.
                    </p>
                </div>

                {/* Botão de cadastro de domínio */}
                <Link
                    href="/domains/new"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                    <Plus className="h-5 w-5" aria-hidden="true" />

                    Novo domínio
                </Link>

            </div>

            {/* Formulário de pesquisa e filtros */}
            <DomainFilters
                registrars={registrars}
                filters={filters}
            />

            {/* Mensagem de parâmetros inválidos */}
            {!result.success && (
                <div
                    role="alert"
                    className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
                >
                    Alguns filtros são inválidos.
                    A listagem padrão foi carregada.
                </div>
            )}

            {/* Área de gerenciamento de domínios */}
            <section className="rounded-xl border border-slate-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b border-slate-200 p-5">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100">

                        <Globe className="h-5 w-5 text-blue-600" />

                    </div>

                    <div>
                        <h2 className="font-semibold text-slate-900">
                            Domínios cadastrados
                        </h2>

                        <p className="text-sm text-slate-500">
                            Consulte e gerencie seus registros.
                        </p>
                    </div>

                </div>

                {/* Listagem dos domínios cadastrados */}
                <DomainTable domains={domains} />

            </section>

        </div>
    );
}