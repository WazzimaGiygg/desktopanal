import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from '@/components/ui/toaster';
import { WindowProvider } from '@/context/WindowContext';

export const metadata: Metadata = {
  title: 'Desktop Wiki Zero',
  description: 'A desktop-like interface for Wiki Zero.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased h-full overflow-hidden">
        <AuthProvider>
          <WindowProvider>
            {children}
            <Toaster />
          </WindowProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
