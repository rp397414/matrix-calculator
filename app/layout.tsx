import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

// Using Inter font for a clean, modern UI
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Matrix Calculator | Addition',
  description: 'An interactive tool for 2x2 matrix addition with a clean UI.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900 antialiased`}>
        {/* Subtle decorative background element */}
        <div className="fixed inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_200px,#e0e7ff,transparent)]"></div>
        </div>
        
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}