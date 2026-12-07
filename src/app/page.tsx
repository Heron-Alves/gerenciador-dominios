import { DashboardCards } from '@/components/dashboard/dashboard-cards';
import { UpcomingExpirations } from '@/components/dashboard/upcoming-expirations';
import { dashboardService } from '@/services/dashboard.service';
import { requirePageSession } from '@/lib/session';

// Garante que os dados sejam consultados a cada requisição.
export const dynamic = 'force-dynamic';

export default async function Home() {

  // Exige uma sessão válida antes de consultar o banco.
  await requirePageSession();

  // Busca os indicadores e os próximos vencimentos.
  const dashboard = await dashboardService.getSummary();

  return (
    <div className="space-y-6">

      {/* Cabeçalho da página */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Visão geral
        </h1>

        <p className="mt-1 text-sm text-slate-500 sm:text-base">
          Acompanhe e gerencie seus domínios em um único lugar.
        </p>
      </div>

      {/* Indicadores gerais do sistema */}
      <DashboardCards
        totalDomains={dashboard.totalDomains}
        activeDomains={dashboard.activeDomains}
        expiringSoonDomains={dashboard.expiringSoonDomains}
        expiredDomains={dashboard.expiredDomains}
        autoRenewDomains={dashboard.autoRenewDomains}
        totalRegistrars={dashboard.totalRegistrars}
      />

      {/* Lista dos próximos vencimentos */}
      <UpcomingExpirations
        domains={dashboard.upcomingExpirations}
      />

    </div>
  );
}