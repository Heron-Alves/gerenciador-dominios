import { NextResponse } from 'next/server';
import { dashboardService } from '@/services/dashboard.service';

// Garante que os indicadores sejam consultados dinamicamente
export const dynamic = 'force-dynamic';

export async function GET() {
    try {

        // Busca os indicadores do dashboard
        const summary = await dashboardService.getSummary();

        // Retorna os indicadores com sucesso
        return NextResponse.json(summary, {
            status: 200,
        });

    } catch (error) {

        // Registra o erro para auxiliar na identificação do problema
        console.error(
            'Erro ao buscar indicadores do dashboard:',
            error
        );

        // Retorna uma mensagem de erro ao cliente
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