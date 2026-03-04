'use client';

import './globals.css';
import { usePathname } from 'next/navigation';
import { AuthProvider } from './components/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith('/dashboard');
  const isLogin = pathname === '/login';
  const hideChrome = isDashboard || isLogin;

  return (
    <html lang="en">
      <head>
        <title>DataForge.AI — AI Data Analyst</title>
        <meta name="description" content="AI-powered data analysis that transforms your spreadsheets into executive insights, professional charts, and automated reports — all in minutes." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <AuthProvider>
          {!hideChrome && <Navbar />}
          <main>{children}</main>
          {!hideChrome && <Footer />}
        </AuthProvider>
      </body>
    </html>
  );
}
