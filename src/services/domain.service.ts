import { prisma } from '@/lib/prisma';
import type { DomainInput } from '@/schemas/domain.schema';
import type { DomainRenewInput } from '@/schemas/domain-renew.schema';
import { getDomainStatus, getDaysUntilExpiration } from '@/utils/domain-status';

// Adiciona as informações calculadas de vencimento ao domínio.
function enrichDomain<T extends { expiresAt: Date }>(
    domain: T
) {
    return {
        ...domain,
        status: getDomainStatus(domain.expiresAt),
        daysUntilExpiration: getDaysUntilExpiration(
            domain.expiresAt
        ),
    };
}

function prepareDomainData(data: DomainInput) {
    return {
        name: data.name,

        registeredAt: data.registeredAt
            ? new Date(`${data.registeredAt}T00:00:00.000Z`)
            : null,

        expiresAt: new Date(
            `${data.expiresAt}T00:00:00.000Z`
        ),

        autoRenew: data.autoRenew,
        notes: data.notes ?? null,
        registrarId: data.registrarId,
    };
}

export const domainService = {

    async findAll() {
        const domains = await prisma.domain.findMany({
            include: {
                registrar: true,
            },
            orderBy: {
                expiresAt: 'asc',
            },
        });

        return domains.map(enrichDomain);
    },

    async findById(id: number) {
        const domain = await prisma.domain.findUnique({
            where: { id },
            include: {
                registrar: true,
                histories: {
                    orderBy: {
                        createdAt: 'desc',
                    },
                },
            },
        });

        return domain ? enrichDomain(domain) : null;
    },

    async create(data: DomainInput) {
        return prisma.domain.create({
            data: {
                ...prepareDomainData(data),

                histories: {
                    create: {
                        action: 'CREATED',
                        description: 'Domínio cadastrado no sistema.',
                    },
                },
            },
            include: {
                registrar: true,
            },
        });
    },

    async update(id: number, data: DomainInput) {
        return prisma.domain.update({
            where: { id },

            data: {
                ...prepareDomainData(data),

                histories: {
                    create: {
                        action: 'UPDATED',
                        description: 'Dados do domínio atualizados.',
                    },
                },
            },

            include: {
                registrar: true,
            },
        });
    },

    async renew(id: number, data: DomainRenewInput) {
        const domain = await prisma.domain.findUnique({
            where: { id },
        });

        if (!domain) {
            throw new Error('DOMAIN_NOT_FOUND');
        }

        const newExpiresAt = new Date(
            `${data.expiresAt}T00:00:00.000Z`
        );

        if (newExpiresAt <= domain.expiresAt) {
            throw new Error('INVALID_RENEWAL_DATE');
        }

        return prisma.domain.update({
            where: {
                id,
                expiresAt: domain.expiresAt,
            },

            data: {
                expiresAt: newExpiresAt,

                histories: {
                    create: {
                        action: 'RENEWED',
                        description:
                            `Domínio renovado de ${domain.expiresAt.toISOString().slice(0, 10)
                            } para ${data.expiresAt}.`,
                    },
                },
            },

            include: {
                registrar: true,
                histories: {
                    orderBy: {
                        createdAt: 'desc',
                    },
                },
            },
        });
    },

    async delete(id: number) {
        return prisma.domain.delete({
            where: { id },
        });
    },
};