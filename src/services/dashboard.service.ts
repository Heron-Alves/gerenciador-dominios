import { prisma } from '@/lib/prisma';
import { domainService } from '@/services/domain.service';

export const dashboardService = {

    async getSummary() {

        // Busca os domínios e a quantidade de registradoras
        const [domains, totalRegistrars] = await Promise.all([
            domainService.findAll(),
            prisma.registrar.count(),
        ]);

        // Calcula os indicadores de vencimento
        const totalDomains = domains.length;

        const activeDomains = domains.filter(
            (domain) => domain.status === 'ACTIVE'
        ).length;

        const expiringSoonDomains = domains.filter(
            (domain) => domain.status === 'EXPIRING_SOON'
        ).length;

        const expiredDomains = domains.filter(
            (domain) => domain.status === 'EXPIRED'
        ).length;

        // Calcula os domínios com renovação automática
        const autoRenewDomains = domains.filter(
            (domain) => domain.autoRenew
        ).length;

        // Seleciona os próximos cinco domínios a vencer
        const upcomingExpirations = domains
            .filter(
                (domain) => domain.daysUntilExpiration >= 0
            )
            .sort(
                (a, b) =>
                    a.daysUntilExpiration - b.daysUntilExpiration
            )
            .slice(0, 5);

        // Retorna os indicadores do dashboard
        return {
            totalDomains,
            activeDomains,
            expiringSoonDomains,
            expiredDomains,
            autoRenewDomains,
            totalRegistrars,
            upcomingExpirations,
        };
    },
};