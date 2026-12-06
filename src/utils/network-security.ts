import { Resolver } from 'node:dns/promises';
import ipaddr from 'ipaddr.js';

const DOMAIN_REGEX =
    /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

const RESTRICTED_SUFFIXES = [
    '.localhost',
    '.local',
    '.internal',
    '.lan',
    '.home.arpa',
];

export function validatePublicHostname(domain: string) {
    const hostname = domain.trim().toLowerCase();

    if (
        hostname.length > 253 ||
        !DOMAIN_REGEX.test(hostname)
    ) {
        throw new Error('INVALID_DOMAIN');
    }

    if (
        RESTRICTED_SUFFIXES.some((suffix) =>
            hostname.endsWith(suffix)
        )
    ) {
        throw new Error('RESTRICTED_DOMAIN');
    }

    return hostname;
}

export function isPublicIp(address: string): boolean {
    try {
        const ip = ipaddr.process(address);

        return ip.range() === 'unicast';
    } catch {
        return false;
    }
}

export async function resolvePublicAddress(domain: string) {
    const hostname = validatePublicHostname(domain);

    const resolver = new Resolver({
        timeout: 3000,
        tries: 1,
    });

    const results = await Promise.allSettled([
        resolver.resolve4(`${hostname}.`),
        resolver.resolve6(`${hostname}.`),
    ]);

    const addresses = results.flatMap((result) =>
        result.status === 'fulfilled'
            ? result.value
            : []
    );

    if (addresses.length === 0) {
        throw new Error('DNS_RESOLUTION_FAILED');
    }

    if (addresses.some((address) => !isPublicIp(address))) {
        throw new Error('RESTRICTED_IP_ADDRESS');
    }

    return {
        hostname,
        address: addresses[0],
    };
}