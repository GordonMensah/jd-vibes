import type { Metadata } from 'next';
import { Playfair_Display, Lato } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-lato',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Jade & David | Wedding',
  description: 'Join us as we celebrate the union of Jade & David on July 4, 2026.',
  openGraph: {
    title: 'Jade & David | Wedding',
    description: 'Two hearts. One love. Forever begins.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body
        style={{ backgroundColor: '#FDF6F0' }}
        className="font-lato antialiased min-h-screen"
      >
        <div className={`${playfair.variable} ${lato.variable}`}>
          {children}
        </div>
      </body>
    </html>
  );
}
