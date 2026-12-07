
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const BASE_URL = 'http://localhost:3000';
const OUTPUT_DIR = 'docs/screenshots';

async function main() {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
        throw new Error(
            'Credenciais administrativas não configuradas.'
        );
    }

    await mkdir(OUTPUT_DIR, { recursive: true });

    const browser = await chromium.launch({
        headless: true,
    });

    try {
        const context = await browser.newContext({
            viewport: {
                width: 1440,
                height: 900,
            },
            deviceScaleFactor: 1,
            locale: 'pt-BR',
        });

        const page = await context.newPage();

        async function capture(filename: string) {
            await page.evaluate(() => document.fonts.ready);

            await page.screenshot({
                path: `${OUTPUT_DIR}/${filename}.png`,
                fullPage: true,
                animations: 'disabled',
            });

            console.log(`Imagem salva: ${filename}.png`);
        }

        async function navigate(path: string) {
            const response = await page.goto(
                `${BASE_URL}${path}`,
                {
                    waitUntil: 'load',
                }
            );

            if (!response?.ok()) {
                throw new Error(`Falha ao acessar ${path}`);
            }

            if (
                path !== '/login' &&
                new URL(page.url()).pathname === '/login'
            ) {
                throw new Error('Sessão não autenticada.');
            }
        }

        // 1. Tela de login

        await navigate('/login');
        await capture('login');

        // Autenticação pela API

        const login = await context.request.post(
            `${BASE_URL}/api/auth/login`,
            {
                data: {
                    email,
                    password,
                },
            }
        );

        if (!login.ok()) {
            throw new Error(
                `Falha na autenticação: HTTP ${login.status()}`
            );
        }

        // 2. Dashboard

        await navigate('/');
        await capture('dashboard');

        // 3. Listagem de domínios

        await navigate('/domains');
        await capture('domains');

        // 4. Listagem de registradoras

        await navigate('/registrars');
        await capture('registrars');

        // 5. Detalhes do domínio

        const domainId =
            process.env.SCREENSHOT_DOMAIN_ID || '13';

        await navigate(`/domains/${domainId}`);

        await page.getByRole('heading', {
            name: 'Diagnóstico DNS',
            exact: true,
        }).waitFor();

        await capture('domain-details');

        // 6. Diagnóstico DNS

        console.log('Realizando consulta DNS...');

        const dnsSection = page.locator('section').filter({
            has: page.getByRole('heading', {
                name: 'Diagnóstico DNS',
                exact: true,
            }),
        });

        await dnsSection.getByRole('button', {
            name: 'Consultar DNS',
            exact: true,
        }).click();

        await dnsSection.getByRole('button', {
            name: 'Consultar novamente',
            exact: true,
        }).waitFor({
            state: 'visible',
            timeout: 30000,
        });

        await dnsSection.locator('[role="status"]')
            .filter({ hasText: 'Consultados' })
            .waitFor({
                state: 'visible',
                timeout: 30000,
            });

        await dnsSection.screenshot({
            path: `${OUTPUT_DIR}/dns.png`,
            animations: 'disabled',
        });

        console.log('Imagem salva: dns.png');

        // 7. Certificado SSL/TLS

        console.log('Verificando certificado SSL/TLS...');

        const sslSection = page.locator('section').filter({
            has: page.getByRole('heading', {
                name: 'Certificado SSL/TLS',
                exact: true,
            }),
        });

        await sslSection.getByRole('button', {
            name: 'Verificar certificado',
            exact: true,
        }).click();

        await sslSection.getByRole('button', {
            name: 'Verificar novamente',
            exact: true,
        }).waitFor({
            state: 'visible',
            timeout: 30000,
        });

        await sslSection.getByRole('heading', {
            name: 'Informações do certificado',
            exact: true,
        }).waitFor({
            state: 'visible',
            timeout: 30000,
        });

        await sslSection.screenshot({
            path: `${OUTPUT_DIR}/ssl.png`,
            animations: 'disabled',
        });

        console.log('Imagem salva: ssl.png');

        // 8. Versão mobile

        await page.setViewportSize({
            width: 390,
            height: 844,
        });

        await navigate('/');
        await capture('mobile');

        console.log('\n================================');
        console.log('8 imagens geradas com sucesso!');
        console.log(`Pasta: ${OUTPUT_DIR}`);
        console.log('================================');

    } finally {
        await browser.close();
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
