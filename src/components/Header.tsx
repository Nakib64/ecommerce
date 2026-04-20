"use client";

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Menu } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import AuthModal from './AuthModal';
import { useGlobalSettings } from '@/hooks/useGlobalSettings';
import { useNavLinks } from '@/hooks/useNavLinks';

// Modular Sub-components
import Logo from './header/Logo';
import DesktopNav from './header/DesktopNav';
import MobileNav from './header/MobileNav';
import HeaderActions from './header/HeaderActions';

function HeaderComponent() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const { setIsCartOpen } = useCart();
  const { setIsWishlistOpen } = useWishlist();

  const { data: global, isLoading: isGlobalLoading } = useGlobalSettings();
  const { data: navLinks, isLoading: isNavLoading } = useNavLinks();

  const [isVisible, setIsVisible] = useState(true);
  const scrollRef = React.useRef(0);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    const prevScrollY = scrollRef.current;
    const delta = currentScrollY - prevScrollY;

    // Stability Logic:
    // 1. Show at very top
    // 2. Hide on significant scroll down (> 180px)
    // 3. Show on scroll up
    // 4. Threshold displacement (> 5px) to ignore micro-scrolls

    if (currentScrollY < 15) {
      setIsVisible(true);
    } else if (Math.abs(delta) > 5) {
      if (delta > 0 && currentScrollY > 180) {
        setIsVisible(false);
      } else if (delta < 0) {
        setIsVisible(true);
      }
      scrollRef.current = currentScrollY;
    }
  }, []);

  useEffect(() => {
    scrollRef.current = window.scrollY;
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const handleMobileMenuOpen = useCallback(() => setIsMobileMenuOpen(true), []);
  const handleMobileMenuClose = useCallback(() => setIsMobileMenuOpen(false), []);
  const handleAuthModalOpen = useCallback(() => setIsAuthModalOpen(true), []);
  const handleAuthModalClose = useCallback(() => setIsAuthModalOpen(false), []);
  const handleWishlistOpen = useCallback(() => setIsWishlistOpen(true), []);
  const handleCartOpen = useCallback(() => setIsCartOpen(true), []);

  if (isGlobalLoading || isNavLoading || !global || !navLinks) {
    return <header className="sticky top-0 z-40 w-full bg-white h-[85px] border-b border-gray-100 animate-pulse" />;
  }

  return (
    <header className="sticky top-0 z-40 w-full font-avenir" style={{ backgroundColor: global.ui.navbar_bg }}>
      <div className="relative z-50 h-[85px] px-4 md:px-8 xl:px-[4vw] flex items-center justify-between border-b border-gray-100 shadow-sm" style={{ backgroundColor: global.ui.navbar_bg }}>
        <button
          onClick={handleMobileMenuOpen}
          className="lg:hidden text-black hover:opacity-70 transition-opacity p-2"
        >
          <Menu strokeWidth={1.5} size={26} />
        </button>

        <Logo logoUrl={global.logo.image_url} />
        <DesktopNav navigation={navLinks} />
        <HeaderActions
          onWishlistOpen={handleWishlistOpen}
          onAuthModalOpen={handleAuthModalOpen}
          onCartOpen={handleCartOpen}
          isLoggedIn={isLoggedIn}
        />
      </div>


      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={handleMobileMenuClose}
        navigation={navLinks}
        logoUrl={global.logo.image_url}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={handleAuthModalClose}
      />
    </header>
  );
}

const Header = React.memo(HeaderComponent);
export default Header;
