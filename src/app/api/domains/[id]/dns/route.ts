import { NextResponse } from 'next/server';

import { domainService } from '@/services/domain.service';
import { dnsService } from '@/services/dns.service';
import { getSession } from '@/lib/session';

export const runtime = 'nodejs';

interface RouteContext {
    params: Promise<{
        id: string;
    }>;
}

export async function GET(
    _request: Request,
    { params }: RouteContext
) {
    try {
        // Valida a sessão antes de executar consultas DNS.
        const session = await getSession();

        if (!session) {
            return NextResponse.json(
                { message: 'Acesso não autorizado.' },
                { status: 401 }
            );
        }

        const { id } = await params;
        const domainId = Number(id);

        if (
            !/^\d+$/.test(id) ||
            !Number.isSafeInteger(domainId) ||
            domainId <= 0 ||
            domainId > 2147483647
        ) {
            return NextResponse.json(
                { message: 'Identificador inválido.' },
                { status: 400 }
            );
        }

        const domain = await domainService.findById(domainId);

        if (!domain) {
            return NextResponse.json(
                { message: 'Domínio não encontrado.' },
                { status: 404 }
            );
        }

        const result = await dnsService.lookup(domain.name);

        return NextResponse.json(result, {
            status: 200,
            headers: {
                'Cache-Control': 'no-store',
            },
        });

    } catch (error) {
        if (
            error instanceof Error &&
            (
                error.message === 'INVALID_DOMAIN' ||
                error.message === 'RESTRICTED_DOMAIN'
            )
        ) {
            return NextResponse.json(
                {
                    message:
                        'O domínio não é permitido para consultas DNS.',
                },
                { status: 400 }
            );
        }

        console.error('Erro no diagnóstico DNS:', error);

        return NextResponse.json(
            {
                message:
                    'Não foi possível realizar o diagnóstico DNS.',
            },
            { status: 500 }
        );
    }
}