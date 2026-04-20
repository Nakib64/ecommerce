"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback, useMemo } from 'react';
import { addToWishlist as apiAddToWishlist } from '@/lib/api';
import { toast } from 'sonner';

interface WishlistItem {
  id: string | number;
  slug: string;
  title: string;
  price: string;
  image: string;
}

interface WishlistContextType {
  isWishlistOpen: boolean;
  setIsWishlistOpen: (isOpen: boolean) => void;
  wishlistItems: WishlistItem[];
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string | number) => void;
  isInWishlist: (id: string | number) => boolean;
  syncWishlistWithServer: () => Promise<void>;
  clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('hypefly_wishlist');
    if (savedWishlist) {
      try {
        setWishlistItems(JSON.parse(savedWishlist));
      } catch (e) {
        console.error('Failed to parse wishlist from localStorage', e);
      }
    }
    setIsInitialized(true);
  }, []);

  // Save wishlist to localStorage on changes
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('hypefly_wishlist', JSON.stringify(wishlistItems));
    }
  }, [wishlistItems, isInitialized]);

  const isInWishlist = useCallback((id: string | number) => {
    return wishlistItems.some((item) => item.id === id);
  }, [wishlistItems]);

  const addToWishlist = useCallback((item: WishlistItem) => {
    const isCurrentlyIn = wishlistItems.some((i) => i.id === item.id);
    
    if (isCurrentlyIn) {
      toast.info(`Removed from wishlist`, {
        description: item.title,
        duration: 2000,
      });
      setWishlistItems((prev) => prev.filter((i) => i.id !== item.id));
    } else {
      toast.success(`Added to wishlist`, {
        description: item.title,
        duration: 3000,
      });
      setWishlistItems((prev) => [...prev, item]);
    }
  }, [wishlistItems]);

  const removeFromWishlist = useCallback((id: string | number) => {
    const itemToRemove = wishlistItems.find((i) => i.id === id);
    if (itemToRemove) {
      toast.info(`Removed from wishlist`, {
        description: itemToRemove.title,
        duration: 2000,
      });
    }
    setWishlistItems((prev) => prev.filter((item) => item.id !== id));
  }, [wishlistItems]);

  const clearWishlist = useCallback(() => {
    setWishlistItems([]);
    localStorage.removeItem('hypefly_wishlist');
  }, []);

  const syncWishlistWithServer = useCallback(async () => {
    const localItems = [...wishlistItems];
    if (localItems.length === 0) return;

    try {
      for (const item of localItems) {
        await apiAddToWishlist(item.id);
      }
      console.log("Successfully synced wishlist with server.");
      clearWishlist(); 
    } catch (error) {
      console.error("Failed to sync wishlist", error);
    }
  }, [wishlistItems, clearWishlist]);

  const contextValue = useMemo(() => ({
    isWishlistOpen,
    setIsWishlistOpen,
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    syncWishlistWithServer,
    clearWishlist
  }), [
    isWishlistOpen,
    setIsWishlistOpen,
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    syncWishlistWithServer,
    clearWishlist
  ]);

  return (
    <WishlistContext.Provider value={contextValue}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
