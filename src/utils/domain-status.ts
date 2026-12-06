export type DomainStatus =
    | 'ACTIVE'
    | 'EXPIRING_SOON'
    | 'EXPIRED';

export const EXPIRATION_WARNING_DAYS = 30;

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

// Calcula a quantidade de dias restantes até o vencimento.
export function getDaysUntilExpiration(
    expiresAt: Date | string
): number {
    const expiration = new Date(expiresAt);
    const today = new Date();

    // Normaliza as datas para evitar diferenças de horário.
    const expirationDate = Date.UTC(
        expiration.getUTCFullYear(),
        expiration.getUTCMonth(),
        expiration.getUTCDate()
    );

    const currentDate = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    return Math.round(
        (expirationDate - currentDate) /
        MILLISECONDS_PER_DAY
    );
}

// Classifica o domínio conforme a proximidade do vencimento.
export function getDomainStatus(
    expiresAt: Date | string
): DomainStatus {
    const days = getDaysUntilExpiration(expiresAt);

    if (days < 0) {
        return 'EXPIRED';
    }

    if (days <= EXPIRATION_WARNING_DAYS) {
        return 'EXPIRING_SOON';
    }

    return 'ACTIVE';
}