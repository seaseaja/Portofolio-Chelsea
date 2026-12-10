import './globals.css';
import { themeScript } from '../lib/themeScript';
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';

const display = Fraunces({ subsets: ['latin'], variable: '--font-display', axes: ['SOFT', 'opsz'], style: ['normal', 'italic'] });
const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['400', '500'] });

const description = 'Chelsea Arlyn — Informatics student at Bunda Mulia University building responsive, user-friendly web apps with Next.js, React, FastAPI and PHP.';

export const metadata = {
  metadataBase: new URL('https://chelsearlyn.vercel.app'),
  title: 'Chelsea Arlyn — Web Developer & UI/UX',
  description,
  openGraph: {
    title: 'Chelsea Arlyn — Web Developer & UI/UX',
    description,
    url: '/',
    images: [{ url: '/chelsea-arlyn.png', alt: 'Chelsea Arlyn' }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { themeColor: '#070b14' };

export default function RootLayout({ children }) {
  return <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
    <body>{children}</body>
  </html>;
}
