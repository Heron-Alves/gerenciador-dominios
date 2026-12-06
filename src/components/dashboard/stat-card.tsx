import type { LucideIcon } from 'lucide-react';

type StatCardVariant =
    | 'blue'
    | 'green'
    | 'amber'
    | 'red'
    | 'purple'
    | 'slate';

interface StatCardProps {
    title: string;
    value: number;
    description: string;
    icon: LucideIcon;
    variant: StatCardVariant;
}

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
        <article className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition-shadow hover:shadow-md sm:p-5">

            <div className="flex flex-col-reverse items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-3">

                <h2 className="min-w-0 text-xs font-medium leading-snug text-slate-600 sm:text-sm">
                    {title}
                </h2>

                <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:h-11 sm:w-11 sm:rounded-xl ${variants[variant]}`}
                >
                    <Icon
                        className="h-4 w-4 sm:h-5 sm:w-5"
                        aria-hidden="true"
                    />
                </div>

            </div>

            <p className="mt-3 break-all text-2xl font-bold tracking-tight text-slate-900 sm:mt-4 sm:text-3xl">
                {value}
            </p>

            <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {description}
            </p>

        </article>
    );
}