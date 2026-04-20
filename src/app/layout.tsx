import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Inter } from 'next/font/google';
import './globals.css';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import CartDrawer from '@/components/CartDrawer';
import { MessageCircleQuestion } from 'lucide-react';
import { Toaster } from 'sonner';
import AnalyticsTracker from '@/components/AnalyticsTracker';
import QueryProvider from '@/providers/QueryProvider';


const avenirFont = localFont({
  src: '../../public/fonts/avenir.woff2',
  variable: '--font-avenir',
  display: 'swap',
});

const interFont = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Hype Fly India | Buy Sneakers and Streetwear',
  description: "India's Trusted Source for Authentic Sneakers and Streetwear. Shop from a wide range of brands.",
  icons: {
    icon: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${avenirFont.variable} ${interFont.variable} font-avenir antialiased text-[#333]`}>
        <QueryProvider>
          <AnalyticsTracker />
          {children}
          <Toaster position="top-center" richColors closeButton />
        </QueryProvider>
      </body>
    </html>
  );
}
