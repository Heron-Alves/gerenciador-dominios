import { NextResponse } from 'next/server';

import { domainService } from '@/services/domain.service';
import { sslService } from '@/services/ssl.service';

export const runtime = 'nodejs';

interface RouteContext {
    params: Promise<{
        id: string;
    }>;
}

const errorConfig: Record<
    string,
    { message: string; status: number }
> = {
    INVALID_DOMAIN: {
        message: 'O nome do domínio é inválido.',
        status: 400,
    },

    RESTRICTED_DOMAIN: {
        message: 'Este domínio não é permitido para consultas.',
        status: 400,
    },

    RESTRICTED_IP_ADDRESS: {
        message: 'O endereço de rede do domínio não é permitido.',
        status: 400,
    },

    DNS_RESOLUTION_FAILED: {
        message: 'Não foi possível localizar o endereço do domínio.',
        status: 502,
    },

    SSL_CONNECTION_TIMEOUT: {
        message: 'Tempo limite da conexão SSL excedido.',
        status: 504,
    },

    CERTIFICATE_NOT_FOUND: {
        message: 'Nenhum certificado SSL foi encontrado.',
        status: 502,
    },

    ECONNREFUSED: {
        message: 'O servidor recusou a conexão HTTPS.',
        status: 502,
    },

    ECONNRESET: {
        message: 'A conexão foi encerrada pelo servidor.',
        status: 502,
    },

    ETIMEDOUT: {
        message: 'O servidor demorou muito para responder.',
        status: 504,
    },
};

export async function GET(
    _request: Request,
    { params }: RouteContext
) {
    try {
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

        const result = await sslService.check(domain.name);

        return NextResponse.json(result, {
            status: 200,
            headers: {
                'Cache-Control': 'no-store',
            },
        });
    } catch (error) {
        if (error instanceof Error) {
            const code =
                (error as NodeJS.ErrnoException).code ??
                error.message;

            const config = errorConfig[code];

            if (config) {
                return NextResponse.json(
                    { message: config.message },
                    { status: config.status }
                );
            }
        }

        console.error('Erro no diagnóstico SSL:', error);

        return NextResponse.json(
            {
                message:
                    'Não foi possível verificar o certificado SSL.',
            },
            { status: 500 }
        );
    }
}
