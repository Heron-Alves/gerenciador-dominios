
// Página inicial do painel administrativo.
export default function Home() {
  return (
    <section>

      <h1 className="text-2xl font-bold">
        Visão geral
      </h1>

      <p className="mt-2 text-muted">
        Acompanhe e gerencie seus domínios em um único lugar.
      </p>

      <div className="mt-6 rounded-xl border border-border bg-surface p-6 shadow-sm">

        <h2 className="text-lg font-semibold">
          Bem-vindo ao Domain Manager
        </h2>

        <p className="mt-2 text-sm text-muted">
          Seu painel de gerenciamento de domínios.
        </p>

      </div>

    </section>
  );
}
