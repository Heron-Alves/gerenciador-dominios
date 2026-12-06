export default function Loading() {
    return (
        <div
            className="animate-pulse space-y-6"
            role="status"
            aria-label="Carregando dashboard"
        >

            {/* Carregamento do cabeçalho */}
            <div className="space-y-3">
                <div className="h-7 w-40 rounded bg-slate-300" />

                <div className="h-4 w-full max-w-md rounded bg-slate-200" />
            </div>

            {/* Carregamento dos cards de indicadores */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                {Array.from({ length: 6 }).map((_, index) => (
                    <div
                        key={index}
                        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between">

                            <div className="h-4 w-32 rounded bg-slate-200" />

                            <div className="h-11 w-11 rounded-xl bg-slate-200" />

                        </div>

                        <div className="mt-4 h-8 w-12 rounded bg-slate-300" />

                        <div className="mt-2 h-3 w-48 max-w-full rounded bg-slate-200" />

                    </div>
                ))}

            </div>

            {/* Carregamento da tabela de vencimentos */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

                <div className="h-6 w-48 rounded bg-slate-300" />

                <div className="mt-2 h-4 w-full max-w-sm rounded bg-slate-200" />

                <div className="mt-6 space-y-4">

                    {Array.from({ length: 3 }).map((_, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between gap-4 border-t border-slate-100 py-4"
                        >
                            <div className="h-4 w-1/3 rounded bg-slate-200" />

                            <div className="h-4 w-1/5 rounded bg-slate-200" />

                            <div className="h-4 w-1/6 rounded bg-slate-200" />

                        </div>
                    ))}

                </div>

            </div>

        </div>
    );
}