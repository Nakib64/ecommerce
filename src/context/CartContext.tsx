"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback, useMemo } from 'react';
import { syncCart } from '@/lib/api';
import { toast } from 'sonner';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string, size?: string) => void;
  updateQuantity: (id: string, size: string | undefined, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  cartTotal: number;
  cartCount: number;
  syncCartWithServer: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('hypefly_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart from localStorage', e);
      }
    }
    setIsInitialized(true);
  }, []);

  // Save cart to localStorage on changes
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('hypefly_cart', JSON.stringify(cartItems));
    }
  }, [cartItems, isInitialized]);

  const addItem = useCallback((item: CartItem) => {
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (i) => i.id === item.id && i.size === item.size
      );

      if (existingItemIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += item.quantity;
        return newItems;
      }

      return [...prevItems, item];
    });
    
    // Trigger modern toast
    toast.success(`Added to cart`, {
      description: `${item.name}${item.size ? ` - ${item.size}` : ''}`,
      duration: 3000,
    });

    setIsCartOpen(true);
  }, []);

  const removeItem = useCallback((id: string, size?: string) => {
    setCartItems((prevItems) => 
      prevItems.filter((item) => !(item.id === id && item.size === size))
    );
  }, []);

  const updateQuantity = useCallback((id: string, size: string | undefined, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id, size);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.size === size ? { ...item, quantity } : item
      )
    );
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setCartItems([]);
    localStorage.removeItem('hypefly_cart');
  }, []);

  const syncCartWithServer = useCallback(async () => {
    const localItems = [...cartItems];
    if (localItems.length === 0) return;

    try {
      console.log("Syncing cart items with server:", localItems);
      await syncCart(localItems);
      clearCart();
    } catch (error) {
      console.error("Failed to sync cart", error);
    }
  }, [cartItems, clearCart]);

  const cartTotal = useMemo(() => cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  ), [cartItems]);

  const cartCount = useMemo(() => cartItems.reduce(
    (count, item) => count + item.quantity,
    0
  ), [cartItems]);

  const contextValue = useMemo(() => ({
    cartItems,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    cartTotal,
    cartCount,
    syncCartWithServer,
  }), [
    cartItems,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isCartOpen,
    cartTotal,
    cartCount,
    syncCartWithServer,
  ]);

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
