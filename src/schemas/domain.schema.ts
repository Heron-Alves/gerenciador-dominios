import { z } from 'zod';

const domainRegex =
    /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

export const domainSchema = z.object({
    name: z
        .string()
        .trim()
        .toLowerCase()
        .max(253, 'O domínio deve possuir no máximo 253 caracteres.')
        .regex(domainRegex, 'Informe um domínio válido.'),

    registeredAt: z
        .iso.date('Informe uma data de registro válida.')
        .nullable()
        .optional(),

    expiresAt: z
        .iso.date('Informe uma data de vencimento válida.'),

    autoRenew: z
        .boolean()
        .default(false),

    notes: z
        .string()
        .trim()
        .max(2000, 'As observações devem possuir no máximo 2000 caracteres.')
        .nullable()
        .optional(),

    registrarId: z
        .number()
        .int()
        .positive()
        .max(2147483647),
}).refine(
    (data) =>
        !data.registeredAt ||
        data.expiresAt >= data.registeredAt,
    {
        message: 'O vencimento não pode ser anterior à data de registro.',
        path: ['expiresAt'],
    }
);

export type DomainInput = z.infer<typeof domainSchema>;