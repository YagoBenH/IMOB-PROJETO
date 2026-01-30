import type React from 'react';
import type { Metadata } from 'next';
import './global.css';

export const metadata: Metadata = {
  title: 'ML',
  description: 'Login e cadastro de usuários',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body className="antialiased">{children}</body>
    </html>
  );
}
