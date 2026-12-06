import { CalendarClock, Globe } from 'lucide-react';

// Estrutura dos domínios apresentados na tabela
interface UpcomingDomain {
    id: number;
    name: string;
    expiresAt: Date | string;
    daysUntilExpiration: number;
    status: 'ACTIVE' | 'EXPIRING_SOON' | 'EXPIRED';
    registrar: {
        name: string;
    };
}

// Propriedades recebidas pelo componente
interface UpcomingExpirationsProps {
    domains: UpcomingDomain[];
}

// Define os textos e as cores de cada situação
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

// Formata a data sem alterações causadas pelo fuso horário
function formatDate(date: Date | string) {
    return new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'UTC',
    }).format(new Date(date));
}

export function UpcomingExpirations({
    domains,
}: UpcomingExpirationsProps) {
    return (
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

            {/* Cabeçalho da seção */}
            <div className="flex items-center gap-3 border-b border-slate-200 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <CalendarClock className="h-5 w-5" />
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                        Próximos vencimentos
                    </h2>

                    <p className="text-sm text-slate-500">
                        Acompanhe os prazos de renovação dos seus domínios.
                    </p>
                </div>
            </div>

            {domains.length === 0 ? (

                /* Estado vazio da tabela */
                <div className="flex flex-col items-center px-5 py-12 text-center">
                    <CalendarClock className="mb-3 h-10 w-10 text-slate-300" />

                    <p className="font-medium text-slate-700">
                        Nenhum vencimento encontrado
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                        Os próximos vencimentos aparecerão aqui.
                    </p>
                </div>

            ) : (

                /* Tabela responsiva de vencimentos */
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">

                        <thead className="bg-slate-50 text-slate-600">
                            <tr>
                                <th scope="col" className="px-5 py-3 font-medium">
                                    Domínio
                                </th>

                                <th scope="col" className="px-5 py-3 font-medium">
                                    Registradora
                                </th>

                                <th scope="col" className="px-5 py-3 font-medium">
                                    Vencimento
                                </th>

                                <th scope="col" className="px-5 py-3 font-medium">
                                    Dias restantes
                                </th>

                                <th scope="col" className="px-5 py-3 font-medium">
                                    Situação
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {domains.map((domain) => (
                                <tr
                                    key={domain.id}
                                    className="transition-colors hover:bg-slate-50"
                                >
                                    <td className="whitespace-nowrap px-5 py-4">
                                        <div className="flex items-center gap-2">
                                            <Globe className="h-4 w-4 shrink-0 text-blue-600" />

                                            <span className="font-medium text-slate-900">
                                                {domain.name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                                        {domain.registrar.name}
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                                        {formatDate(domain.expiresAt)}
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-700">
                                        {domain.daysUntilExpiration} dias
                                    </td>

                                    <td className="whitespace-nowrap px-5 py-4">
                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusConfig[domain.status].className}`}
                                        >
                                            {statusConfig[domain.status].label}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            )}

        </section>
    );
}