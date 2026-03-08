import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Cake } from '../models/Cake';

interface CartContextType {
  cakes: Cake[];
  addCake: (cake: Cake) => void;
  removeCake: (cakeId: string) => void;
  clearCart: () => void;
  loading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = '@cake_cart';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cakes, setCakes] = useState<Cake[]>([]);
  const [loading, setLoading] = useState(true);

  // Load cart data from storage on app start
  useEffect(() => {
    loadCartFromStorage();
  }, []);

  const loadCartFromStorage = async () => {
    try {
      const storedCart = await AsyncStorage.getItem(CART_STORAGE_KEY);
      if (storedCart) {
        // Parse the stored data and convert date strings back to Date objects
        const parsedCakes = JSON.parse(storedCart).map((cake: any) => ({
          ...cake,
          createdAt: new Date(cake.createdAt),
        }));
        setCakes(parsedCakes);
      }
    } catch (error) {
      console.error('Error loading cart from storage:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveCartToStorage = async (cakesToSave: Cake[]) => {
    try {
      await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cakesToSave));
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  };

  const addCake = (cake: Cake) => {
    const newCakes = [...cakes, cake];
    setCakes(newCakes);
    saveCartToStorage(newCakes);
  };

  const removeCake = (cakeId: string) => {
    const newCakes = cakes.filter(cake => cake.id !== cakeId);
    setCakes(newCakes);
    saveCartToStorage(newCakes);
  };

  const clearCart = () => {
    setCakes([]);
    saveCartToStorage([]);
  };

  return (
    <CartContext.Provider value={{ cakes, addCake, removeCake, clearCart, loading }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};