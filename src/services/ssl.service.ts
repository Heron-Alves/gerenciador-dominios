import tls from 'node:tls';

import {
    resolvePublicAddress,
} from '@/utils/network-security';

export interface SslResult {
    domain: string;
    checkedAt: string;
    durationMs: number;

    status: 'VALID' | 'EXPIRING_SOON' | 'EXPIRED' | 'INVALID';

    isValid: boolean;
    isExpired: boolean;
    daysUntilExpiration: number;

    certificate: {
        subject: string | null;
        issuer: string | null;
        validFrom: string;
        validTo: string;
        serialNumber: string | null;
        fingerprint256: string | null;
        subjectAltName: string | null;
    };

    connection: {
        protocol: string | null;
        cipher: string | null;
        authorized: boolean;
        authorizationError: string | null;
    };
}

function normalizeCertificateField(
    value: string | string[] | null | undefined
): string | null {
    if (Array.isArray(value)) {
        return value.join(', ');
    }

    return value ?? null;
}

export const sslService = {
    async check(domain: string): Promise<SslResult> {
        const startedAt = Date.now();

        const { hostname, address } =
            await resolvePublicAddress(domain);

        return new Promise<SslResult>((resolve, reject) => {
            const socket = tls.connect({
                host: address,
                port: 443,
                servername: hostname,
                rejectUnauthorized: false,
                minVersion: 'TLSv1.2',
            });

            const timeout = setTimeout(() => {
                socket.destroy(
                    new Error('SSL_CONNECTION_TIMEOUT')
                );
            }, 5000);

            socket.once('error', (error) => {
                clearTimeout(timeout);
                socket.destroy();
                reject(error);
            });

            socket.once('secureConnect', () => {
                try {
                    const certificate =
                        socket.getPeerCertificate();

                    if (
                        !certificate ||
                        !certificate.valid_from ||
                        !certificate.valid_to
                    ) {
                        throw new Error('CERTIFICATE_NOT_FOUND');
                    }

                    const validFrom = new Date(
                        certificate.valid_from
                    );

                    const validTo = new Date(
                        certificate.valid_to
                    );

                    const now = Date.now();

                    const daysUntilExpiration = Math.ceil(
                        (validTo.getTime() - now) /
                        (1000 * 60 * 60 * 24)
                    );

                    const hostnameError =
                        tls.checkServerIdentity(
                            hostname,
                            certificate
                        );

                    const isExpired =
                        validTo.getTime() <= now;

                    const isNotYetValid =
                        validFrom.getTime() > now;

                    const isValid =
                        socket.authorized &&
                        !hostnameError &&
                        !isExpired &&
                        !isNotYetValid;

                    const status = isExpired
                        ? 'EXPIRED'
                        : !isValid
                            ? 'INVALID'
                            : daysUntilExpiration <= 30
                                ? 'EXPIRING_SOON'
                                : 'VALID';

                    const cipher = socket.getCipher();

                    resolve({
                        domain: hostname,
                        checkedAt: new Date().toISOString(),
                        durationMs: Date.now() - startedAt,

                        status,
                        isValid,
                        isExpired,

                        daysUntilExpiration,

                        certificate: {
                            subject: normalizeCertificateField(
                                certificate.subject?.CN
                            ),
                            issuer: normalizeCertificateField(
                                certificate.issuer?.O ??
                                certificate.issuer?.CN
                            ),

                            validFrom: validFrom.toISOString(),
                            validTo: validTo.toISOString(),

                            serialNumber:
                                certificate.serialNumber ?? null,

                            fingerprint256:
                                certificate.fingerprint256 ?? null,

                            subjectAltName:
                                certificate.subjectaltname ?? null,
                        },

                        connection: {
                            protocol: socket.getProtocol(),
                            cipher: cipher?.name ?? null,
                            authorized: socket.authorized,

                            authorizationError: hostnameError?.message ??
                                (socket.authorizationError
                                    ? String(socket.authorizationError)
                                    : null),
                        },
                    });
                } catch (error) {
                    reject(error);
                } finally {
                    clearTimeout(timeout);
                    socket.destroy();
                }
            });
        });
    },
};