// src/app/layout.tsx
import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Professional Site',
  description: 'Built with Next.js 15, TypeScript, and Tailwind CSS',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-800">
        <header className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-5 shadow-md">
          <nav className="container mx-auto flex justify-between items-center px-4">
            <h1 className="text-xl font-bold">MySite</h1>
            <div className="space-x-6">
              <a href="/" className="hover:text-yellow-400">Home</a>
              <a href="/about" className="hover:text-yellow-400">About</a>
              <a href="/contact" className="hover:text-yellow-400">Contact</a>
            </div>
          </nav>
        </header>
        <main className="container mx-auto px-4 py-8">{children}</main>
        <footer className="bg-gray-100 text-center py-6 text-sm mt-12 text-gray-600">
          © {new Date().getFullYear()} MySite. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
