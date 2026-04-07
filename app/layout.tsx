import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/Sidebar';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'User & Posts Dashboard',
  description: 'A dashboard to manage users and their posts using JSONPlaceholder API.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="app-shell">
        <Sidebar />
        <div className="main-area">{children}</div>
      </body>
    </html>
  );
}
