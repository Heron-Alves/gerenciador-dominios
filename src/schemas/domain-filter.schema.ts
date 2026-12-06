import { z } from 'zod';

export const domainFilterSchema = z.object({

    // Busca pelo nome do domínio.
    search: z.string()
        .trim()
        .max(253, 'A busca deve ter no máximo 253 caracteres.')
        .optional(),

    // Filtra pelo status de vencimento.
    status: z.enum([
        'ACTIVE',
        'EXPIRING_SOON',
        'EXPIRED',
    ], {
        error: 'Informe um status de vencimento válido.',
    }).optional(),

    // Filtra pela registradora.
    registrarId: z.coerce.number({
        error: 'Informe um identificador de registradora válido.',
    })
        .int('O identificador deve ser um número inteiro.')
        .positive('O identificador deve ser positivo.')
        .max(2147483647, 'Identificador fora do limite permitido.')
        .optional(),

    // Filtra pela renovação automática.
    autoRenew: z.enum(['true', 'false'], {
        error: 'Informe true ou false para a renovação automática.',
    })
        .transform((value) => value === 'true')
        .optional(),

    // Define o campo utilizado na ordenação.
    sortBy: z.enum([
        'name',
        'expiresAt',
        'createdAt',
    ], {
        error: 'Informe um campo de ordenação válido.',
    }).default('expiresAt'),

    // Define a direção da ordenação.
    order: z.enum([
        'asc',
        'desc',
    ], {
        error: 'Informe uma direção de ordenação válida.',
    }).default('asc'),

});

// Exporta o tipo dos filtros validados.
export type DomainFilterInput = z.infer<
    typeof domainFilterSchema
>;