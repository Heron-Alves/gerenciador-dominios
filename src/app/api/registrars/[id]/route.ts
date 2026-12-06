import { NextResponse } from 'next/server';
import { Prisma } from '@/generated/prisma/client';
import { registrarService } from '@/services/registrar.service';
import { registrarSchema } from '@/schemas/registrar.schema';

type RouteContext = {
    params: Promise<{ id: string }>;
};

// Valida o formato e o intervalo permitido para o ID.
function isValidId(id: number, rawId: string) {
    return (
        /^\d+$/.test(rawId) &&
        Number.isSafeInteger(id) &&
        id > 0 &&
        id <= 2147483647
    );
}

function handleError(error: unknown) {
    if (error instanceof SyntaxError) {
        return NextResponse.json(
            { message: 'JSON inválido.' },
            { status: 400 }
        );
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        switch (error.code) {
            case 'P2025':
                return NextResponse.json(
                    { message: 'Registradora não encontrada.' },
                    { status: 404 }
                );

            case 'P2002':
                return NextResponse.json(
                    { message: 'Esta registradora já está cadastrada.' },
                    { status: 409 }
                );

            case 'P2003':
                return NextResponse.json(
                    {
                        message: 'Não é possível excluir uma registradora vinculada a domínios.',
                    },
                    { status: 409 }
                );
        }
    }

    console.error('Erro na operação de registradora:', error);

    return NextResponse.json(
        { message: 'Erro interno do servidor.' },
        { status: 500 }
    );
}

export async function GET(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { id } = await params;
        const registrarId = Number(id);

        if (!isValidId(registrarId, id)) {
            return NextResponse.json(
                { message: 'ID inválido.' },
                { status: 400 }
            );
        }

        const registrar = await registrarService.findById(registrarId);

        if (!registrar) {
            return NextResponse.json(
                { message: 'Registradora não encontrada.' },
                { status: 404 }
            );
        }

        return NextResponse.json(registrar);
    } catch (error) {
        return handleError(error);
    }
}

export async function PUT(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { id } = await params;
        const registrarId = Number(id);

        if (!isValidId(registrarId, id)) {
            return NextResponse.json(
                { message: 'ID inválido.' },
                { status: 400 }
            );
        }

        const body = await request.json();
        const validation = registrarSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                {
                    message: 'Dados inválidos.',
                    errors: validation.error.issues,
                },
                { status: 400 }
            );
        }

        const registrar = await registrarService.update(
            registrarId,
            validation.data
        );

        return NextResponse.json(registrar);
    } catch (error) {
        return handleError(error);
    }
}

export async function DELETE(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { id } = await params;
        const registrarId = Number(id);

        if (!isValidId(registrarId, id)) {
            return NextResponse.json(
                { message: 'ID inválido.' },
                { status: 400 }
            );
        }

        await registrarService.delete(registrarId);

        return new NextResponse(null, { status: 204 });
    } catch (error) {
        return handleError(error);
    }
}