import type { Metadata } from 'next';
import { Playfair_Display, Lato, Great_Vibes } from 'next/font/google';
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

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Joseph & Danielle | Wedding',
  description: 'Join us as we celebrate the union of Joseph & Danielle on September 2026.',
  openGraph: {
    title: 'Joseph & Danielle | Wedding',
    description: 'Together with their families. September 2026.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable} ${greatVibes.variable}`}>
      <body
        style={{ backgroundColor: '#3a0d16' }}
        className="font-lato antialiased min-h-screen"
      >
        {/* ── Global burgundy linen texture ── */}
        <div aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <filter id="linen" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.45 0.75" numOctaves="6" seed="3" stitchTiles="stitch" result="noise"/>
                <feColorMatrix type="matrix"
                  values="0 0 0 0 0.28  0 0 0 0 0.04  0 0 0 0 0.08  0 0 0 18 -7"
                  in="noise" result="coloured"/>
                <feBlend in="SourceGraphic" in2="coloured" mode="multiply"/>
              </filter>
              <filter id="grain" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
                <feTurbulence type="turbulence" baseFrequency="0.85" numOctaves="3" seed="8" stitchTiles="stitch" result="g"/>
                <feColorMatrix type="matrix"
                  values="0 0 0 0 0.22  0 0 0 0 0.03  0 0 0 0 0.06  0 0 0 10 -4"
                  in="g" result="tinted"/>
                <feBlend in="SourceGraphic" in2="tinted" mode="overlay"/>
              </filter>
              <pattern id="weft" x="0" y="0" width="4" height="3" patternUnits="userSpaceOnUse">
                <line x1="0" y1="1.5" x2="4" y2="1.5" stroke="rgba(255,210,180,0.04)" strokeWidth="0.6"/>
              </pattern>
              <pattern id="warp" x="0" y="0" width="3" height="4" patternUnits="userSpaceOnUse">
                <line x1="1.5" y1="0" x2="1.5" y2="4" stroke="rgba(255,200,160,0.03)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" filter="url(#linen)" fill="#4a1020"/>
            <rect width="100%" height="100%" filter="url(#grain)" fill="#3a0d16"/>
            <rect width="100%" height="100%" fill="url(#weft)"/>
            <rect width="100%" height="100%" fill="url(#warp)"/>
          </svg>
        </div>
        <div className={`${playfair.variable} ${lato.variable} ${greatVibes.variable}`} style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </div>
      </body>
    </html>
  );
}
