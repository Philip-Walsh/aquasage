'use client';

import { Inter } from 'next/font/google';
import { AIProvider } from '@/contexts/AIContext';
import { MainLayout } from '@/components/MainLayout';
import { FloatingAI } from '@/components/FloatingAI';

const inter = Inter({ subsets: ['latin'] });

export function RootLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gray-900 text-white min-h-screen`}>
        <AIProvider>
          <MainLayout>
            {children}
          </MainLayout>
          <FloatingAI />
        </AIProvider>
      </body>
    </html>
  );
} 