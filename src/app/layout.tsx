import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Inter } from 'next/font/google';
import './globals.css';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CartProvider } from '@/context/CartContext';
import CartDrawer from '@/components/CartDrawer';
import { MessageCircleQuestion } from 'lucide-react';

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
      <body className={`${avenirFont.variable} ${interFont.variable} font-avenir antialiased text-[#333] bg-[#161b22]`}>
        <CartProvider>
          {/* Cart Drawer is always present but hidden by state */}
          <CartDrawer />

           <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex flex-col gap-3">
        {/* WhatsApp Button */}
        <a href="https://wa.me/+8801315168075" target="_blank" rel="noopener noreferrer" className="w-12 h-12 md:w-14 md:h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform cursor-pointer">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 md:w-8 md:h-8">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.827z"></path>
          </svg>
        </a>
        {/* Help Button */}
        <button className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center text-black shadow-lg hover:scale-110 transition-transform cursor-pointer border border-gray-200">
          <MessageCircleQuestion className="w-6 h-6 md:w-8 md:h-8" fill="white" stroke="black" strokeWidth={1.5} />
        </button>
      </div>
          
          {/* The Footer sits completely fixed in the deepest z-index layer at all times. */}
          <div className="fixed bottom-0 left-0 w-full h-auto -z-10 bg-[#161b22] flex flex-col justify-end overflow-y-auto">
            <Footer />
          </div>

          {/* The primary application shell slides vertically over the fixed footer.
              The 100vh bottom margin ensures that the user can scroll until this entire white layer
              recedes past the top edge of the browser, flawlessly exposing the entire footer block exactly as requested. */}
          <div id="main-app-content" className="relative z-10 bg-white w-full min-h-screen shadow-[0_30px_60px_rgba(0,0,0,1)] mb-[100vh]">
            <TopBar />
            <Header />
            <main>
              {children}
            </main>
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
