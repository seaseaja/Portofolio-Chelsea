import './globals.css';

const description = 'Chelsea Arlyn — Informatics student at Universitas Bunda Mulia building responsive, user-friendly web apps with Next.js, React, FastAPI and PHP.';

export const metadata = {
  metadataBase: new URL('https://portofolio-chelsea-phi.vercel.app'),
  title: 'Chelsea Arlyn — Front-end Developer',
  description,
  openGraph: {
    title: 'Chelsea Arlyn — Front-end Developer',
    description,
    url: '/',
    images: [{ url: '/chelsea-arlyn.png', alt: 'Chelsea Arlyn' }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
