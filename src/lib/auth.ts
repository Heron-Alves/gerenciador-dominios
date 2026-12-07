import { SignJWT, jwtVerify } from 'jose';

export const SESSION_COOKIE = 'domain_manager_session';

export const SESSION_DURATION = 60 * 60 * 8;

interface SessionPayload {
    userId: number;
    name: string;
    email: string;
}

function getSecretKey() {
    const secret = process.env.AUTH_SECRET;

    if (!secret || secret.length < 32) {
        throw new Error('AUTH_SECRET inválida ou não configurada.');
    }

    return new TextEncoder().encode(secret);
}

export async function createSession(payload: SessionPayload) {
    return new SignJWT({ ...payload })
        .setProtectedHeader({ alg: 'HS256' })
        .setSubject(String(payload.userId))
        .setIssuer('domain-manager')
        .setAudience('domain-manager-admin')
        .setIssuedAt()
        .setExpirationTime('8h')
        .sign(getSecretKey());
}

export async function verifySession(
    token: string
): Promise<SessionPayload | null> {
    try {
        const { payload } = await jwtVerify(
            token,
            getSecretKey(),
            {
                algorithms: ['HS256'],
                issuer: 'domain-manager',
                audience: 'domain-manager-admin',
                requiredClaims: ['exp', 'iat', 'sub'],
            }
        );

        if (
            typeof payload.userId !== 'number' ||
            !Number.isSafeInteger(payload.userId) ||
            payload.userId <= 0 ||
            payload.sub !== String(payload.userId) ||
            typeof payload.name !== 'string' ||
            typeof payload.email !== 'string'
        ) {
            return null;
        }

        return {
            userId: payload.userId,
            name: payload.name,
            email: payload.email,
        };
    } catch {
        return null;
    }
}