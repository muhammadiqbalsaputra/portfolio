import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Portofolio - Muhammad Iqbal Saputra',
  description: 'Portofolio profesional untuk lamaran kerja IT Support dan Web Developer.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
