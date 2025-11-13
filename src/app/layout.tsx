
"use client";

import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { BottomNavbar } from '@/components/BottomNavbar';
import { AppProvider } from '@/context/AppContext';

// Metadata should be defined outside the component in a non-"use client" file if possible
// For simplicity, we keep it here.
const metadata: Metadata = {
  title: 'Executive Skills Coach',
  description: 'Learn executive skills to succeed in your career.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-gray-50">
        <AppProvider>
          <div className="flex flex-col min-h-screen">
            <main className="flex-grow pb-24">
                {children}
            </main>
            <BottomNavbar />
          </div>
          <Toaster />
        </AppProvider>
      </body>
    </html>
  );
}
