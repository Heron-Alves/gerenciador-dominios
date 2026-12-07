import { NextResponse } from 'next/server';
import { Prisma } from '@/generated/prisma/client';
import { domainSchema } from '@/schemas/domain.schema';
import { domainService } from '@/services/domain.service';
import { domainFilterSchema } from '@/schemas/domain-filter.schema';
import { getSession } from '@/lib/session';

export async function GET(request: Request) {
    try {
        // Valida a sessão do administrador.
        const session = await getSession();

        if (!session) {
            return NextResponse.json(
                { message: 'Acesso não autorizado.' },
                { status: 401 }
            );
        }

        // Extrai os parâmetros de busca e filtros da URL.
        const { searchParams } = new URL(request.url);

        const query = Object.fromEntries(
            searchParams.entries()
        );

        // Valida os parâmetros recebidos.
        const result = domainFilterSchema.safeParse(query);

        if (!result.success) {
            return NextResponse.json(
                {
                    message: 'Parâmetros de filtro inválidos.',
                    errors: result.error.flatten(),
                },
                { status: 400 }
            );
        }

        // Busca os domínios utilizando os filtros validados.
        const domains = await domainService.findAll(
            result.data
        );

        return NextResponse.json(domains);

    } catch (error) {
        console.error('Erro ao listar domínios:', error);

        return NextResponse.json(
            { message: 'Erro interno do servidor.' },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        // Valida a sessão do administrador.
        const session = await getSession();

        if (!session) {
            return NextResponse.json(
                { message: 'Acesso não autorizado.' },
                { status: 401 }
            );
        }

        // Recebe os dados do domínio.
        const body = await request.json();

        const result = domainSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                {
                    message: 'Dados inválidos.',
                    errors: result.error.issues,
                },
                { status: 400 }
            );
        }

        const domain = await domainService.create(
            result.data
        );

        return NextResponse.json(domain, {
            status: 201,
        });

    } catch (error) {
        if (error instanceof SyntaxError) {
            return NextResponse.json(
                { message: 'JSON inválido.' },
                { status: 400 }
            );
        }

        if (
            error instanceof
            Prisma.PrismaClientKnownRequestError
        ) {
            if (error.code === 'P2002') {
                return NextResponse.json(
                    {
                        message: 'Este domínio já está cadastrado.',
                    },
                    { status: 409 }
                );
            }

            if (error.code === 'P2003') {
                return NextResponse.json(
                    {
                        message: 'A registradora informada não existe.',
                    },
                    { status: 400 }
                );
            }
        }

        console.error('Erro ao cadastrar domínio:', error);

        return NextResponse.json(
            { message: 'Erro ao cadastrar domínio.' },
            { status: 500 }
        );
    }
}