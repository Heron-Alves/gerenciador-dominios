import {
    Globe,
    CircleCheck,
    Clock,
    CircleAlert,
    RefreshCw,
    Building2,
} from 'lucide-react';

import { StatCard } from './stat-card';

// Indicadores recebidos do dashboard
interface DashboardCardsProps {
    totalDomains: number;
    activeDomains: number;
    expiringSoonDomains: number;
    expiredDomains: number;
    autoRenewDomains: number;
    totalRegistrars: number;
}

export function DashboardCards({
    totalDomains,
    activeDomains,
    expiringSoonDomains,
    expiredDomains,
    autoRenewDomains,
    totalRegistrars,
}: DashboardCardsProps) {
    return (
        <section
            aria-label="Indicadores do dashboard"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >

            {/* Total de domínios cadastrados */}
            <StatCard
                title="Total de domínios"
                value={totalDomains}
                description="Domínios cadastrados no sistema"
                icon={Globe}
                variant="blue"
            />

            {/* Domínios dentro do prazo de validade */}
            <StatCard
                title="Domínios ativos"
                value={activeDomains}
                description="Domínios dentro da validade"
                icon={CircleCheck}
                variant="green"
            />

            {/* Domínios próximos do vencimento */}
            <StatCard
                title="Próximos do vencimento"
                value={expiringSoonDomains}
                description="Domínios que precisam de atenção"
                icon={Clock}
                variant="amber"
            />

            {/* Domínios com prazo de validade expirado */}
            <StatCard
                title="Domínios vencidos"
                value={expiredDomains}
                description="Domínios que necessitam de renovação"
                icon={CircleAlert}
                variant="red"
            />

            {/* Domínios com renovação automática habilitada */}
            <StatCard
                title="Renovação automática"
                value={autoRenewDomains}
                description="Domínios com renovação habilitada"
                icon={RefreshCw}
                variant="purple"
            />

            {/* Total de registradoras cadastradas */}
            <StatCard
                title="Registradoras"
                value={totalRegistrars}
                description="Registradoras cadastradas"
                icon={Building2}
                variant="slate"
            />

        </section>
    );
}