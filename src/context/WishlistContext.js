import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';

// ============================================================
// WishlistContext — daftar produk yang disimpan pengguna.
// Disimpan di React state (bukan AsyncStorage) supaya proyek
// tetap sederhana sesuai cakupan tugas; direset saat app ditutup.
// ============================================================

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([]); // array of product objects

  const isWishlisted = useCallback(
    (productId) => items.some((item) => item.id === productId),
    [items]
  );

  const toggleWishlist = useCallback((product) => {
    setItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  }, []);

  const value = useMemo(
    () => ({ items, isWishlisted, toggleWishlist }),
    [items, isWishlisted, toggleWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist harus dipakai di dalam <WishlistProvider>');
  }
  return ctx;
}
