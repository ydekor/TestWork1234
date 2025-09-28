import '../styles/globals.scss';
import type { Metadata } from 'next';
import { Header } from '@/components/header/Header';
import { Footer } from '@/components/footer/Footer';

export const metadata: Metadata = {
  title: 'Dummy Shop',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="root">
        <Header />
        <main className="pageMain">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
