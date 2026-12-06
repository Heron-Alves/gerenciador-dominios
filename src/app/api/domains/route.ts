import { NextResponse } from 'next/server';
import { Prisma } from '@/generated/prisma/client';
import { domainSchema } from '@/schemas/domain.schema';
import { domainService } from '@/services/domain.service';

export async function GET() {
    try {
        const domains = await domainService.findAll();

        return NextResponse.json(domains);
    } catch (error) {
        console.error('Erro ao listar domínios:', error);

        return NextResponse.json(
            { message: 'Erro ao listar domínios.' },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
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