import bcrypt from 'bcryptjs';
import { prisma } from '../src/lib/prisma';

async function main() {
    const name = process.env.ADMIN_NAME?.trim();
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !email || !password) {
        throw new Error('Configure as variáveis do administrador.');
    }

    if (
        password.length < 12 ||
        Buffer.byteLength(password, 'utf8') > 72
    ) {
        throw new Error('Senha fora dos requisitos de segurança.');
    }

    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        console.log('Administrador já cadastrado.');
        return;
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await prisma.user.create({
        data: {
            name,
            email,
            passwordHash,
        },
    });

    console.log('Administrador criado com sucesso!');
}

main()
    .catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });