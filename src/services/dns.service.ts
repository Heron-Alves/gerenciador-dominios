import { Resolver } from 'node:dns/promises';

type DnsRecordType =
    | 'A'
    | 'AAAA'
    | 'MX'
    | 'NS'
    | 'TXT'
    | 'CNAME'
    | 'SOA';

interface DnsRecordResult {
    type: DnsRecordType;
    status: 'FOUND' | 'NOT_FOUND' | 'ERROR';
    values: string[];
    error?: string;
}

const RECORD_TYPES: DnsRecordType[] = [
    'A',
    'AAAA',
    'MX',
    'NS',
    'TXT',
    'CNAME',
    'SOA',
];

const DOMAIN_REGEX =
    /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

function validateDomain(domain: string) {
    const normalized = domain.trim().toLowerCase();

    if (
        normalized.length > 253 ||
        !DOMAIN_REGEX.test(normalized)
    ) {
        throw new Error('INVALID_DOMAIN');
    }

    const restrictedSuffixes = [
        '.localhost',
        '.local',
        '.internal',
        '.lan',
        '.home.arpa',
    ];

    if (
        restrictedSuffixes.some((suffix) =>
            normalized.endsWith(suffix)
        )
    ) {
        throw new Error('RESTRICTED_DOMAIN');
    }

    return normalized;
}

async function resolveRecord(
    resolver: Resolver,
    domain: string,
    type: DnsRecordType
): Promise<DnsRecordResult> {
    try {
        let values: string[];

        switch (type) {
            case 'A':
                values = await resolver.resolve4(domain);
                break;

            case 'AAAA':
                values = await resolver.resolve6(domain);
                break;

            case 'MX': {
                const records = await resolver.resolveMx(domain);

                values = records
                    .sort((a, b) => a.priority - b.priority)
                    .map(
                        (record) =>
                            `${record.priority} ${record.exchange}`
                    );

                break;
            }

            case 'NS':
                values = await resolver.resolveNs(domain);
                break;

            case 'TXT': {
                const records = await resolver.resolveTxt(domain);

                values = records.map((record) => record.join(''));

                break;
            }

            case 'CNAME':
                values = await resolver.resolveCname(domain);
                break;

            case 'SOA': {
                const record = await resolver.resolveSoa(domain);

                values = [
                    `Servidor primário: ${record.nsname}`,
                    `Responsável: ${record.hostmaster}`,
                    `Serial: ${record.serial}`,
                    `Refresh: ${record.refresh}`,
                    `Retry: ${record.retry}`,
                    `Expire: ${record.expire}`,
                    `TTL mínimo: ${record.minttl}`,
                ];

                break;
            }
        }

        return {
            type,
            status: values.length > 0 ? 'FOUND' : 'NOT_FOUND',
            values,
        };
    } catch (error) {
        const code = (error as NodeJS.ErrnoException).code;

        if (code === 'ENODATA' || code === 'ENOTFOUND') {
            return {
                type,
                status: 'NOT_FOUND',
                values: [],
            };
        }

        return {
            type,
            status: 'ERROR',
            values: [],
            error:
                code === 'ETIMEOUT'
                    ? 'Tempo limite da consulta excedido.'
                    : 'Não foi possível consultar este registro.',
        };
    }
}

export const dnsService = {
    async lookup(domain: string) {
        const hostname = validateDomain(domain);

        const resolver = new Resolver({
            timeout: 3000,
            tries: 1,
        });

        const startedAt = Date.now();

        const records = await Promise.all(
            RECORD_TYPES.map((type) =>
                resolveRecord(resolver, `${hostname}.`, type)
            )
        );

        return {
            domain: hostname,
            checkedAt: new Date().toISOString(),
            durationMs: Date.now() - startedAt,
            records,
            summary: {
                total: records.length,
                found: records.filter(
                    (record) => record.status === 'FOUND'
                ).length,
                notFound: records.filter(
                    (record) => record.status === 'NOT_FOUND'
                ).length,
                errors: records.filter(
                    (record) => record.status === 'ERROR'
                ).length,
            },
        };
    },
};