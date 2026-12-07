import { NextRequest, NextResponse } from 'next/server';

import {
    SESSION_COOKIE,
    verifySession,
} from '@/lib/auth';

export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const isLoginPage = pathname === '/login';

    const isPublicApi =
        pathname === '/api/auth/login' ||
        pathname === '/api/auth/logout';

    const isApiRoute = pathname.startsWith('/api/');

    // Permite acesso às rotas públicas de autenticação.
    if (isPublicApi || isLoginPage) {
        return NextResponse.next();
    }

    const token = request.cookies.get(SESSION_COOKIE)?.value;

    const session = token
        ? await verifySession(token)
        : null;

    // Bloqueia acessos sem autenticação.
    if (!session) {
        if (isApiRoute) {
            return NextResponse.json(
                { message: 'Acesso não autorizado.' },
                { status: 401 }
            );
        }

        return NextResponse.redirect(
            new URL('/login', request.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/',
        '/login',
        '/domains/:path*',
        '/registrars/:path*',
        '/api/:path*',
    ],
};