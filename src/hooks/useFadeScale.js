import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

/**
 * Hook animasi reusable — fade-in + scale-in halus. Dipakai di
 * Splash Screen, transisi antar layar sederhana, dan elemen yang
 * perlu muncul dengan animasi kecil (bukan langsung "meloncat").
 *
 * @param {boolean} trigger - jalankan animasi saat true (default: mount)
 * @param {number} duration - durasi animasi dalam ms
 */
export function useFadeScale({ trigger = true, duration = 400, delay = 0 } = {}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.92)).current;

  useEffect(() => {
    if (!trigger) return;
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);

  return {
    opacity,
    scale,
    style: { opacity, transform: [{ scale }] },
  };
}

export default useFadeScale;
