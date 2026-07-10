import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  lightColors,
  darkColors,
  spacing,
  radius,
  getTypography,
  getTicketDashedBorder,
  getCardShadow,
} from '../theme/palettes';
import { STORAGE_KEYS } from '../constants/storageKeys';

// ============================================================
// ThemeContext — mode Light/Dark + persistensi pilihan pengguna.
// Semua nilai turunan (typography, border, shadow) dihitung ulang
// lewat useMemo setiap kali `mode` berubah, supaya seluruh layar
// otomatis mengikuti tema aktif tanpa perlu logic manual berulang.
// ============================================================

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('light');
  const [isReady, setIsReady] = useState(false);

  // Muat preferensi tema tersimpan saat aplikasi pertama dibuka.
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEYS.THEME_MODE);
        if (saved === 'light' || saved === 'dark') {
          setMode(saved);
        }
      } catch (error) {
        // Jika gagal baca storage, cukup pakai default 'light'.
      } finally {
        setIsReady(true);
      }
    })();
  }, []);

  const toggleTheme = useCallback(() => {
    setMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      AsyncStorage.setItem(STORAGE_KEYS.THEME_MODE, next).catch(() => {});
      return next;
    });
  }, []);

  const setThemeMode = useCallback((nextMode) => {
    setMode(nextMode);
    AsyncStorage.setItem(STORAGE_KEYS.THEME_MODE, nextMode).catch(() => {});
  }, []);

  const value = useMemo(() => {
    const colors = mode === 'dark' ? darkColors : lightColors;
    return {
      mode,
      isDark: mode === 'dark',
      isReady,
      toggleTheme,
      setThemeMode,
      colors,
      spacing,
      radius,
      typography: getTypography(colors),
      ticketDashedBorder: getTicketDashedBorder(colors),
      cardShadow: getCardShadow(colors),
    };
  }, [mode, isReady, toggleTheme, setThemeMode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useThemeContext harus dipakai di dalam <ThemeProvider>');
  }
  return ctx;
}
