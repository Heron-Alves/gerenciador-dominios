
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { execSync } from 'node:child_process';
import { parseEnv } from 'node:util';

function run(command: string) {
    execSync(command, {
        stdio: 'inherit',
    });
}

function generatePassword() {
    return randomBytes(18).toString('hex');
}

function main() {
    console.log('\n========================================');
    console.log('       DOMAIN MANAGER - SETUP');
    console.log('========================================\n');

    // 1. Verificar Docker

    console.log('[1/7] Verificando Docker...');

    try {
        execSync('docker info', {
            stdio: 'ignore',
        });

        execSync('docker compose version', {
            stdio: 'ignore',
        });

        console.log('Docker disponível.\n');

    } catch {
        throw new Error(
            'Docker indisponível. Inicie o Docker Desktop e tente novamente.'
        );
    }

    // 2. Configurar ambiente

    console.log('[2/7] Configurando ambiente...');

    if (!existsSync('.env')) {
        const rootPassword = generatePassword();
        const databasePassword = generatePassword();
        const adminPassword = generatePassword();
        const authSecret = randomBytes(32).toString('hex');

        const envContent = [
            `MYSQL_ROOT_PASSWORD=${rootPassword}`,
            'MYSQL_DATABASE=gerenciador_dominios',
            'MYSQL_USER=domain_user',
            `MYSQL_PASSWORD=${databasePassword}`,
            '',
            `DATABASE_URL="mysql://domain_user:${databasePassword}@localhost:3307/gerenciador_dominios"`,
            '',
            `SHADOW_DATABASE_URL="mysql://domain_user:${databasePassword}@localhost:3307/gerenciador_dominios_shadow"`,
            '',
            '# Autenticação',
            `AUTH_SECRET="${authSecret}"`,
            '',
            '# Administrador inicial',
            'ADMIN_NAME="Administrador"',
            'ADMIN_EMAIL="admin@domainmanager.com"',
            `ADMIN_PASSWORD="${adminPassword}"`,
            '',
        ].join('\n');

        writeFileSync('.env', envContent, {
            flag: 'wx',
            mode: 0o600,
        });

        console.log('Arquivo .env criado com credenciais aleatórias.');

    } else {
        console.log('Arquivo .env existente preservado.');
    }

    const env = parseEnv(readFileSync('.env', 'utf8'));

    const requiredVariables = [
        'MYSQL_ROOT_PASSWORD',
        'MYSQL_DATABASE',
        'MYSQL_USER',
        'MYSQL_PASSWORD',
        'DATABASE_URL',
        'SHADOW_DATABASE_URL',
        'AUTH_SECRET',
        'ADMIN_NAME',
        'ADMIN_EMAIL',
        'ADMIN_PASSWORD',
    ];

    for (const variable of requiredVariables) {
        if (!env[variable]?.trim()) {
            throw new Error(
                `Variável ${variable} não configurada no .env.`
            );
        }
    }

    const authSecret = env.AUTH_SECRET;
    const adminPassword = env.ADMIN_PASSWORD;

    if (!authSecret || authSecret.length < 32) {
        throw new Error(
            'AUTH_SECRET deve possuir pelo menos 32 caracteres.'
        );
    }

    if (
        !adminPassword ||
        adminPassword.length < 12 ||
        Buffer.byteLength(adminPassword, 'utf8') > 72
    ) {
        throw new Error(
            'ADMIN_PASSWORD deve possuir pelo menos 12 caracteres e no máximo 72 bytes.'
        );
    }

    console.log('Configuração validada.\n');

    // 3. Inicializar banco

    console.log('[3/7] Inicializando MySQL...');

    run('docker compose up -d --wait');

    // 4. Executar migrations

    console.log('\n[4/7] Aplicando migrations...');

    run('npx prisma migrate deploy');

    // 5. Gerar Prisma Client

    console.log('\n[5/7] Gerando Prisma Client...');

    run('npx prisma generate');

    // 6. Criar administrador

    console.log('\n[6/7] Configurando administrador...');

    run('npm run admin:create');

    // 7. Iniciar aplicação

    console.log('\n[7/7] Iniciando aplicação...');

    console.log('\n========================================');
    console.log('       DOMAIN MANAGER CONFIGURADO');
    console.log('========================================');
    console.log('URL: http://localhost:3000');
    console.log(`E-mail: ${env.ADMIN_EMAIL}`);
    console.log('Senha inicial: consulte ADMIN_PASSWORD no .env');
    console.log('Se o usuário já existia, utilize sua senha atual.');
    console.log('========================================\n');

    run('npm run dev');
}

try {
    main();
} catch (error) {
    console.error(
        '\nErro durante a configuração:',
        error instanceof Error ? error.message : error
    );

    process.exitCode = 1;
}
