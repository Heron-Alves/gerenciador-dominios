import { NextResponse } from 'next/server';
import { dashboardService } from '@/services/dashboard.service';
import { getSession } from '@/lib/session';

// Garante que os indicadores sejam consultados dinamicamente.
export const dynamic = 'force-dynamic';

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

        // Busca os indicadores do dashboard.
        const summary = await dashboardService.getSummary();

        // Retorna os indicadores com sucesso.
        return NextResponse.json(summary, {
            status: 200,
            headers: {
                'Cache-Control': 'no-store',
            },
        });

    } catch (error) {
        // Registra o erro para auxiliar na identificação do problema.
        console.error(
            'Erro ao buscar indicadores do dashboard:',
            error
        );

        // Retorna uma mensagem de erro ao cliente.
        return NextResponse.json(
            {
                message: 'Erro ao buscar indicadores do dashboard.',
            },
            {
                status: 500,
            }
        );
    }
}