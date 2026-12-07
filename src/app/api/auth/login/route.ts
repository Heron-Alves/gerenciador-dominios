import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

import { prisma } from '@/lib/prisma';
import {
    createSession,
    SESSION_COOKIE,
    SESSION_DURATION,
} from '@/lib/auth';

const loginSchema = z.object({
    email: z.string().trim().email().max(255),
    password: z.string().min(1).max(72),
});

export async function POST(request: NextRequest) {
    try {
        const body = await request.json().catch(() => null);
        const result = loginSchema.safeParse(body);

        if (
            !result.success ||
            Buffer.byteLength(result.data.password, 'utf8') > 72
        ) {
            return NextResponse.json(
                { message: 'Credenciais inválidas.' },
                { status: 400 }
            );
        }

        const { email, password } = result.data;

        const user = await prisma.user.findUnique({
            where: {
                email: email.toLowerCase(),
            },
        });

        if (
            !user ||
            !(await bcrypt.compare(password, user.passwordHash))
        ) {
            return NextResponse.json(
                { message: 'E-mail ou senha incorretos.' },
                { status: 401 }
            );
        }

        const token = await createSession({
            userId: user.id,
            name: user.name,
            email: user.email,
        });

        const response = NextResponse.json({
            message: 'Login realizado com sucesso.',
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        });

        response.cookies.set(SESSION_COOKIE, token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: SESSION_DURATION,
        });

        return response;
    } catch (error) {
        console.error('[AUTH_LOGIN]', error);

        return NextResponse.json(
            { message: 'Erro interno ao realizar login.' },
            { status: 500 }
        );
    }
}