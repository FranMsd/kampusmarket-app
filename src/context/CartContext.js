import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';

// ============================================================
// CartContext — keranjang belanja & simulasi checkout.
// Ini yang membuat "setiap barang yang dijual bisa dibeli":
// ProductCard & ProductDetailScreen menambahkan produk ke sini,
// CartScreen menampilkan ringkasan + tombol bayar (disimulasikan,
// karena tidak ada backend pembayaran sungguhan).
// ============================================================

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // [{ product, quantity }]

  const getQuantity = useCallback(
    (productId) => items.find((it) => it.product.id === productId)?.quantity ?? 0,
    [items]
  );

  const addToCart = useCallback((product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((it) => it.product.id === product.id);
      if (existing) {
        return prev.map((it) =>
          it.product.id === product.id
            ? { ...it, quantity: Math.min(it.quantity + quantity, product.stock || 99) }
            : it
        );
      }
      return [...prev, { product, quantity }];
    });
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    setItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((it) => it.product.id !== productId);
      }
      return prev.map((it) =>
        it.product.id === productId ? { ...it, quantity } : it
      );
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setItems((prev) => prev.filter((it) => it.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = useMemo(
    () => items.reduce((sum, it) => sum + it.quantity, 0),
    [items]
  );

  const totalPriceUSD = useMemo(
    () => items.reduce((sum, it) => sum + it.product.price * it.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalItems,
      totalPriceUSD,
      getQuantity,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [items, totalItems, totalPriceUSD, getQuantity, addToCart, updateQuantity, removeFromCart, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart harus dipakai di dalam <CartProvider>');
  }
  return ctx;
}
