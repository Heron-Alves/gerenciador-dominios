import { NextResponse } from 'next/server';
import { Prisma } from '@/generated/prisma/client';
import { domainService } from '@/services/domain.service';
import { domainRenewSchema } from '@/schemas/domain-renew.schema';
import { getSession } from '@/lib/session';

type RouteContext = {
    params: Promise<{
        id: string;
    }>;
};

export async function PATCH(
    request: Request,
    context: RouteContext
) {
    try {
        // Valida a sessão do administrador.
        const session = await getSession();

        if (!session) {
            return NextResponse.json(
                { message: 'Acesso não autorizado.' },
                { status: 401 }
            );
        }

        const { id } = await context.params;
        const domainId = Number(id);

        if (
            !/^\d+$/.test(id) ||
            !Number.isInteger(domainId) ||
            domainId <= 0 ||
            domainId > 2147483647
        ) {
            return NextResponse.json(
                { message: 'ID inválido.' },
                { status: 400 }
            );
        }

        const body = await request.json();

        const result = domainRenewSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                {
                    message: 'Dados inválidos.',
                    errors: result.error.issues,
                },
                { status: 400 }
            );
        }

        const domain = await domainService.renew(
            domainId,
            result.data
        );

        return NextResponse.json(domain, {
            status: 200,
        });

    } catch (error) {
        if (error instanceof SyntaxError) {
            return NextResponse.json(
                { message: 'JSON inválido.' },
                { status: 400 }
            );
        }

        if (error instanceof Error) {
            if (error.message === 'DOMAIN_NOT_FOUND') {
                return NextResponse.json(
                    { message: 'Domínio não encontrado.' },
                    { status: 404 }
                );
            }

            if (error.message === 'INVALID_RENEWAL_DATE') {
                return NextResponse.json(
                    {
                        message:
                            'A nova data deve ser posterior ao vencimento atual.',
                    },
                    { status: 400 }
                );
            }
        }

        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === 'P2025'
        ) {
            return NextResponse.json(
                {
                    message:
                        'O domínio foi alterado ou excluído. Atualize os dados e tente novamente.',
                },
                { status: 409 }
            );
        }

        console.error('Erro ao renovar domínio:', error);

        return NextResponse.json(
            { message: 'Erro interno do servidor.' },
            { status: 500 }
        );
    }
}