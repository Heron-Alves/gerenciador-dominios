import { NextResponse } from 'next/server';
import { Prisma } from '@/generated/prisma/client';
import { domainSchema } from '@/schemas/domain.schema';
import { domainService } from '@/services/domain.service';
import { getSession } from '@/lib/session';

type RouteContext = {
    params: Promise<{ id: string }>;
};

function parseId(id: string): number | null {
    const domainId = Number(id);

    if (
        !/^\d+$/.test(id) ||
        !Number.isInteger(domainId) ||
        domainId <= 0 ||
        domainId > 2147483647
    ) {
        return null;
    }

    return domainId;
}

function invalidId() {
    return NextResponse.json(
        { message: 'ID inválido.' },
        { status: 400 }
    );
}

// Resposta padronizada para acessos não autorizados.
function unauthorized() {
    return NextResponse.json(
        { message: 'Acesso não autorizado.' },
        { status: 401 }
    );
}

function handleError(error: unknown) {
    if (error instanceof SyntaxError) {
        return NextResponse.json(
            { message: 'JSON inválido.' },
            { status: 400 }
        );
    }

    if (
        error instanceof Prisma.PrismaClientKnownRequestError
    ) {
        if (error.code === 'P2025') {
            return NextResponse.json(
                { message: 'Domínio não encontrado.' },
                { status: 404 }
            );
        }

        if (error.code === 'P2002') {
            return NextResponse.json(
                { message: 'Este domínio já está cadastrado.' },
                { status: 409 }
            );
        }

        if (error.code === 'P2003') {
            return NextResponse.json(
                { message: 'A registradora informada não existe.' },
                { status: 400 }
            );
        }
    }

    console.error('Erro na operação de domínio:', error);

    return NextResponse.json(
        { message: 'Erro interno do servidor.' },
        { status: 500 }
    );
}

// Consulta os detalhes de um domínio.
export async function GET(
    request: Request,
    context: RouteContext
) {
    try {
        // Valida a sessão do administrador.
        const session = await getSession();

        if (!session) {
            return unauthorized();
        }

        const { id } = await context.params;
        const domainId = parseId(id);

        if (domainId === null) {
            return invalidId();
        }

        const domain = await domainService.findById(domainId);

        if (!domain) {
            return NextResponse.json(
                { message: 'Domínio não encontrado.' },
                { status: 404 }
            );
        }

        return NextResponse.json(domain);

    } catch (error) {
        return handleError(error);
    }
}

// Atualiza os dados de um domínio.
export async function PUT(
    request: Request,
    context: RouteContext
) {
    try {
        // Valida a sessão do administrador.
        const session = await getSession();

        if (!session) {
            return unauthorized();
        }

        const { id } = await context.params;
        const domainId = parseId(id);

        if (domainId === null) {
            return invalidId();
        }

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

        const domain = await domainService.update(
            domainId,
            result.data
        );

        return NextResponse.json(domain);

    } catch (error) {
        return handleError(error);
    }
}

// Exclui um domínio cadastrado.
export async function DELETE(
    request: Request,
    context: RouteContext
) {
    try {
        // Valida a sessão do administrador.
        const session = await getSession();

        if (!session) {
            return unauthorized();
        }

        const { id } = await context.params;
        const domainId = parseId(id);

        if (domainId === null) {
            return invalidId();
        }

        await domainService.delete(domainId);

        return new NextResponse(null, {
            status: 204,
        });

    } catch (error) {
        return handleError(error);
    }
}