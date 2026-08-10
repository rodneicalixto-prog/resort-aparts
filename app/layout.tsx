import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Resort Aparts Olímpia | Locação em Olímpia-SP',
  description: 'Apartamentos de 1 quarto para até 5 pessoas em resorts de Olímpia-SP, com atendimento via WhatsApp.',
  openGraph: {
    title: 'Resort Aparts Olímpia',
    description: 'Consulte datas disponíveis em Solar das Águas, Wyndham Olímpia e Hot Beach Suítes.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
