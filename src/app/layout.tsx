import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Befar – Digital befaring for håndverkere',
  description:
    'Spar tid på befaringer. La kunden gjøre jobben hjemmefra – med romskanning, bilder og smarte spørsmål. Du får et ferdig sammendrag med AI-analyse.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nb">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
