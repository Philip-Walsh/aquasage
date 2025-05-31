import type { Metadata } from 'next';
import { RootLayoutClient } from '@/components/RootLayoutClient';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Aquaponics Assistant',
  description: 'Your intelligent assistant for aquaponics systems',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayoutClient>{children}</RootLayoutClient>;
} 