import type { Metadata, Viewport } from 'next';
import './globals.css';

const isProd = process.env.NODE_ENV === 'production';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH !== undefined 
  ? process.env.NEXT_PUBLIC_BASE_PATH 
  : (isProd ? '/edu_children_ios_app' : '');

export const metadata: Metadata = {
  title: 'Domácí Škola - Duolingo pro děti',
  description: 'Procvičování školních předmětů pro 2. a 5. třídu',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'DomácíŠkola',
  },
  manifest: `${basePath}/manifest.json`,
  icons: {
    icon: `${basePath}/icon.svg`,
    apple: `${basePath}/icon.svg`,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#58CC02',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="cs" className="h-full">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className="h-full antialiased bg-slate-100 text-slate-900 selection:bg-brand-green selection:text-white">
        {children}
      </body>
    </html>
  );
}
