import 'server-only';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { prisma } from '@/lib/prisma';

import {
    SESSION_COOKIE,
    verifySession,
} from '@/lib/auth';

// Valida a sessão e verifica se o usuário existe no banco.
export async function getSession() {
    const cookieStore = await cookies();

    const token = cookieStore.get(SESSION_COOKIE)?.value;

    if (!token) {
        return null;
    }

    const session = await verifySession(token);

    if (!session) {
        return null;
    }

    const user = await prisma.user.findUnique({
        where: {
            id: session.userId,
        },
        select: {
            id: true,
            name: true,
            email: true,
        },
    });

    return user;
}

// Exige uma sessão válida para acessar páginas administrativas.
export async function requirePageSession() {
    const session = await getSession();

    if (!session) {
        redirect('/login');
    }

    return session;
}