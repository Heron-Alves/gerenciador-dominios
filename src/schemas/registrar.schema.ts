import { z } from 'zod';

export const registrarSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, 'O nome deve possuir pelo menos 2 caracteres.')
        .max(100, 'O nome deve possuir no máximo 100 caracteres.'),

    website: z
        .string()
        .trim()
        .max(255, 'O site deve possuir no máximo 255 caracteres.')
        .transform((value) => value || undefined)
        .pipe(
            z.url({
                protocol: /^https?$/,
                error: 'Informe uma URL válida com HTTP ou HTTPS.',
            }).optional()
        )
        .optional(),
});

export type RegistrarInput = z.infer<typeof registrarSchema>;