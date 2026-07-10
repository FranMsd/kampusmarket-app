import { useThemeContext } from '../context/ThemeContext';

/**
 * Titik akses tunggal untuk tema di seluruh komponen/layar.
 * Dipisah dari ThemeContext.js supaya import di layar terasa
 * konsisten dengan hook lain (`import { useTheme } from '../hooks/useTheme'`).
 */
export function useTheme() {
  return useThemeContext();
}

export default useTheme;
