import './globals.css';
import React from 'react';

export const metadata = {
  title: 'Peppermint Ministorage',
  description: 'Lockers and compact units near you. Reserve online.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
            <a href="/" className="text-lg font-semibold">Peppermint Ministorage</a>
            <nav className="flex gap-4 text-sm">
              <a href="/sizes-pricing">Sizes & Pricing</a>
              <a href="/locations">Locations</a>
              <a href="/reserve">Reserve</a>
            </nav>
            <a href="/api/auth/signin" className="text-sm">Sign in</a>
          </div>
        </header>
        <main className="mx-auto max-w-6xl p-4">{children}</main>
        <footer className="mt-12 border-t p-6 text-center text-sm text-gray-500">© Peppermint Ministorage</footer>
      </body>
    </html>
  );
}
