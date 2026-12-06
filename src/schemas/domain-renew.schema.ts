import { z } from 'zod';

export const domainRenewSchema = z.object({
    expiresAt: z.iso.date({
        error: 'Informe uma data de vencimento válida.',
    }),
});

export type DomainRenewInput = z.infer<
    typeof domainRenewSchema
>;