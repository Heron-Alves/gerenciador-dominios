import { prisma } from '@/lib/prisma';
import type { DomainInput } from '@/schemas/domain.schema';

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
        return prisma.domain.findMany({
            include: {
                registrar: true,
            },
            orderBy: {
                expiresAt: 'asc',
            },
        });
    },

    async findById(id: number) {
        return prisma.domain.findUnique({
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
    },

    async create(data: DomainInput) {
        return prisma.domain.create({
            data: prepareDomainData(data),
            include: {
                registrar: true,
            },
        });
    },

    async update(id: number, data: DomainInput) {
        return prisma.domain.update({
            where: { id },
            data: prepareDomainData(data),
            include: {
                registrar: true,
            },
        });
    },

    async delete(id: number) {
        return prisma.domain.delete({
            where: { id },
        });
    },
};