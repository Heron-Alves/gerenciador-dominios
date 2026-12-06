import {
    Globe,
    CircleCheck,
    Clock,
    CircleAlert,
    RefreshCw,
    Building2,
} from 'lucide-react';

import { StatCard } from './stat-card';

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
            className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3"
        >
            <StatCard
                title="Total de domínios"
                value={totalDomains}
                description="Domínios cadastrados no sistema"
                icon={Globe}
                variant="blue"
            />

            <StatCard
                title="Domínios ativos"
                value={activeDomains}
                description="Domínios dentro da validade"
                icon={CircleCheck}
                variant="green"
            />

            <StatCard
                title="Próximos do vencimento"
                value={expiringSoonDomains}
                description="Domínios que precisam de atenção"
                icon={Clock}
                variant="amber"
            />

            <StatCard
                title="Domínios vencidos"
                value={expiredDomains}
                description="Domínios que necessitam de renovação"
                icon={CircleAlert}
                variant="red"
            />

            <StatCard
                title="Renovação automática"
                value={autoRenewDomains}
                description="Domínios com renovação habilitada"
                icon={RefreshCw}
                variant="purple"
            />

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