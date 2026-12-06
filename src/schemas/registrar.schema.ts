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
        .pipe(z.url('Informe uma URL válida.'))
        .optional(),
});

export type RegistrarInput = z.infer<typeof registrarSchema>;