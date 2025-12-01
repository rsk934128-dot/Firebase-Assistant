import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Inter } from 'next/font/google';
import { cn } from '@/lib/utils';
import Providers from '@/components/providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Firebase Assistant',
  description: 'Your AI-powered guide to Firebase development.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" style={{ colorScheme: 'light' }}>
      <body className={cn('min-h-screen bg-background font-sans antialiased', inter.variable)}>
        <Providers>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute top-0 left-0 z-50 m-4 px-4 py-2 bg-card text-card-foreground rounded-md ring-2 ring-ring"
            >
              Skip to main content
            </a>
            {children}
            <Toaster />
        </Providers>
      </body>
    </html>
  );
}
