import React, { createContext, useContext, useMemo, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';

// ============================================================
// AuthContext — simulasi login/daftar akun, kini PERSISTEN lewat
// AsyncStorage: jika user sudah pernah login, aplikasi akan
// otomatis masuk ke Home tanpa perlu login ulang setiap dibuka.
// Logout akan menghapus data tersimpan.
// ============================================================

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null = belum login
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  // Cek sesi tersimpan saat aplikasi pertama dibuka.
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_USER);
        if (raw) {
          setUser(JSON.parse(raw));
        }
      } catch (error) {
        // Jika data korup/gagal dibaca, anggap saja belum login.
      } finally {
        setIsBootstrapping(false);
      }
    })();
  }, []);

  const login = useCallback(({ name, email }) => {
    const userData = { name, email };
    setUser(userData);
    AsyncStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(userData)).catch(() => {});
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    AsyncStorage.removeItem(STORAGE_KEYS.AUTH_USER).catch(() => {});
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoggedIn: user !== null,
      isBootstrapping,
      login,
      logout,
    }),
    [user, isBootstrapping, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus dipakai di dalam <AuthProvider>');
  }
  return ctx;
}
