import { NextResponse } from 'next/server';
import { Prisma } from '@/generated/prisma/client';
import { registrarService } from '@/services/registrar.service';
import { registrarSchema } from '@/schemas/registrar.schema';
import { getSession } from '@/lib/session';

export async function GET() {
    try {
        // Valida a sessão do administrador.
        const session = await getSession();

        if (!session) {
            return NextResponse.json(
                { message: 'Acesso não autorizado.' },
                { status: 401 }
            );
        }

        const registrars = await registrarService.findAll();

        return NextResponse.json(registrars);

    } catch (error) {
        console.error('Erro ao listar registradoras:', error);

        return NextResponse.json(
            { message: 'Erro ao listar registradoras.' },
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

        const registrar = await registrarService.create(
            validation.data
        );

        return NextResponse.json(registrar, {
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
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === 'P2002'
        ) {
            return NextResponse.json(
                { message: 'Esta registradora já está cadastrada.' },
                { status: 409 }
            );
        }

        console.error('Erro ao cadastrar registradora:', error);

        return NextResponse.json(
            { message: 'Erro ao cadastrar registradora.' },
            { status: 500 }
        );
    }
}