import Link from 'next/link';
import { Globe, Pencil, Eye } from 'lucide-react';
import type { domainService } from '@/services/domain.service';

// Utiliza o tipo de retorno do serviço de domínios.
type Domain = Awaited<
    ReturnType<typeof domainService.findAll>
>[number];

interface DomainTableProps {
    domains: Domain[];
}

// Define os estilos e textos de cada situação.
const statusConfig = {
    ACTIVE: {
        label: 'Ativo',
        className: 'bg-green-100 text-green-700',
    },
    EXPIRING_SOON: {
        label: 'Vence em breve',
        className: 'bg-amber-100 text-amber-700',
    },
    EXPIRED: {
        label: 'Vencido',
        className: 'bg-red-100 text-red-700',
    },
};

// Formata a data sem alterações causadas pelo fuso horário.
function formatDate(date: Date) {
    return new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'UTC',
    }).format(date);
}

export function DomainTable({ domains }: DomainTableProps) {

    // Exibe uma mensagem quando não existem registros.
    if (domains.length === 0) {
        return (
            <div className="flex flex-col items-center gap-3 p-12 text-center">

                <Globe className="h-10 w-10 text-slate-300" />

                <h3 className="font-semibold text-slate-900">
                    Nenhum domínio encontrado
                </h3>

                <p className="text-sm text-slate-500">
                    Cadastre um domínio para começar.
                </p>

            </div>
        );
    }

    return (
        <>

            {/* Permite rolagem horizontal em telas menores */}
            <div className="overflow-x-auto">

                <table className="w-full whitespace-nowrap text-left text-sm">

                    {/* Cabeçalho da tabela */}
                    <thead className="bg-slate-50 text-slate-600">

                        <tr>
                            <th className="px-5 py-4 font-medium">
                                Domínio
                            </th>

                            <th className="px-5 py-4 font-medium">
                                Registradora
                            </th>

                            <th className="px-5 py-4 font-medium">
                                Vencimento
                            </th>

                            <th className="px-5 py-4 font-medium">
                                Dias restantes
                            </th>

                            <th className="px-5 py-4 font-medium">
                                Renovação automática
                            </th>

                            <th className="px-5 py-4 font-medium">
                                Situação
                            </th>

                            <th className="px-5 py-4 text-center font-medium">
                                Ações
                            </th>
                        </tr>

                    </thead>

                    {/* Registros de domínios */}
                    <tbody className="divide-y divide-slate-100">

                        {domains.map((domain) => {

                            const status = statusConfig[domain.status];

                            return (
                                <tr
                                    key={domain.id}
                                    className="transition-colors hover:bg-slate-50"
                                >

                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2 font-medium text-slate-900">

                                            <Globe className="h-4 w-4 shrink-0 text-blue-600" />

                                            {domain.name}

                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-slate-600">
                                        {domain.registrar.name}
                                    </td>

                                    <td className="px-5 py-4 text-slate-600">
                                        {formatDate(domain.expiresAt)}
                                    </td>

                                    <td className="px-5 py-4 text-slate-600">

                                        {domain.daysUntilExpiration < 0
                                            ? `Há ${Math.abs(domain.daysUntilExpiration)} dias`
                                            : `${domain.daysUntilExpiration} dias`}

                                    </td>

                                    <td className="px-5 py-4">

                                        <span className={
                                            domain.autoRenew
                                                ? 'font-medium text-green-600'
                                                : 'text-slate-500'
                                        }>
                                            {domain.autoRenew
                                                ? 'Habilitada'
                                                : 'Desabilitada'}
                                        </span>

                                    </td>

                                    <td className="px-5 py-4">

                                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${status.className}`}>
                                            {status.label}
                                        </span>

                                    </td>

                                    {/* Ações de gerenciamento do domínio */}
                                    <td className="px-5 py-4">

                                        <div className="flex items-center justify-center gap-2">

                                            <Link
                                                href={`/domains/${domain.id}`}
                                                title="Visualizar detalhes e histórico"
                                                aria-label={`Visualizar domínio ${domain.name}`}
                                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
                                            >
                                                <Eye className="h-4 w-4" aria-hidden="true" />
                                            </Link>
                                            <Link
                                                href={`/domains/${domain.id}/edit`}
                                                title="Editar domínio"
                                                aria-label={`Editar domínio ${domain.name}`}
                                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                                            >
                                                <Pencil
                                                    className="h-4 w-4"
                                                    aria-hidden="true"
                                                />
                                            </Link>

                                        </div>

                                    </td>

                                </tr>
                            );
                        })}

                    </tbody>

                </table>

            </div>

            {/* Rodapé com a quantidade de registros */}
            <div className="border-t border-slate-200 px-5 py-4 text-sm text-slate-500">
                Exibindo {domains.length}{' '}
                {domains.length === 1 ? 'domínio' : 'domínios'}
            </div>

        </>
    );
}