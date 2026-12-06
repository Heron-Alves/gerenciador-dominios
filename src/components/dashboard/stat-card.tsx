import type { LucideIcon } from 'lucide-react';

// Cores disponíveis para os indicadores
type StatCardVariant =
    | 'blue'
    | 'green'
    | 'amber'
    | 'red'
    | 'purple'
    | 'slate';

// Propriedades recebidas pelo componente
interface StatCardProps {
    title: string;
    value: number;
    description: string;
    icon: LucideIcon;
    variant: StatCardVariant;
}

// Define a identidade visual de cada indicador
const variants: Record<StatCardVariant, string> = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    amber: 'bg-amber-100 text-amber-600',
    red: 'bg-red-100 text-red-600',
    purple: 'bg-purple-100 text-purple-600',
    slate: 'bg-slate-100 text-slate-600',
};

export function StatCard({
    title,
    value,
    description,
    icon: Icon,
    variant,
}: StatCardProps) {
    return (
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">

            {/* Título e ícone do indicador */}
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-medium text-slate-600">
                    {title}
                </h2>

                <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${variants[variant]}`}
                >
                    <Icon
                        className="h-5 w-5"
                        aria-hidden="true"
                    />
                </div>
            </div>

            {/* Valor do indicador */}
            <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                {value}
            </p>

            {/* Descrição complementar */}
            <p className="mt-1 text-xs text-slate-500">
                {description}
            </p>

        </article>
    );
}