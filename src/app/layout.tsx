
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import { AppShell } from '@/components/layout/app-shell';

import './globals.css';

// Configura a fonte principal da aplicação.
const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

// Configura a fonte monoespaçada.
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// Define os metadados da aplicação.
export const metadata: Metadata = {
  title: {
    default: 'Domain Manager',
    template: '%s | Domain Manager',
  },
  description:
    'Sistema de gerenciamento de domínios, registradoras e controle de vencimentos.',
};

// Define a estrutura global da aplicação.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >

        <AppShell>
          {children}
        </AppShell>

      </body>

    </html>
  );
}
