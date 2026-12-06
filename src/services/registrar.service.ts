import { prisma } from '@/lib/prisma';
import type { RegistrarInput } from '@/schemas/registrar.schema';

export const registrarService = {
    // Lista as registradoras e a quantidade de domínios vinculados.
    async findAll() {
        return prisma.registrar.findMany({
            orderBy: {
                name: 'asc',
            },
            include: {
                _count: {
                    select: {
                        domains: true,
                    },
                },
            },
        });
    },

    async findById(id: number) {
        return prisma.registrar.findUnique({
            where: { id },
        });
    },

    async create(data: RegistrarInput) {
        return prisma.registrar.create({
            data,
        });
    },

    async update(id: number, data: RegistrarInput) {
        return prisma.registrar.update({
            where: { id },
            data: {
                name: data.name,
                website: data.website ?? null,
            },
        });
    },

    async delete(id: number) {
        return prisma.registrar.delete({
            where: { id },
        });
    },
};