import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import './globals.css';

const spaceGrotesk = localFont({
  src: './fonts/SpaceGrotesk-Variable.woff2',
  variable: '--font-space-grotesk',
  weight: '500 700',
  display: 'swap',
});

const inter = localFont({
  src: './fonts/Inter-Variable.woff2',
  variable: '--font-inter',
  weight: '400 700',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: './fonts/JetBrainsMono-Variable.woff2',
  variable: '--font-jetbrains-mono',
  weight: '400 700',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#fafafa',
};

export const metadata: Metadata = {
  title: 'KNIGHTSHADOWS — Local-First Rust Developer Tooling',
  description:
    'KnightShadows builds fast, deterministic, local-first developer tools in Rust: Beru (C++ package manager), beru_index (223+ C++ recipes), and tuipdf (offline TUI PDF optimizer).',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-[#fafafa] font-sans text-[#09090b]`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[6px] focus:bg-[#09090b] focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:font-medium focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
