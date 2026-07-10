import { useEffect, useState } from 'react';

/**
 * Mengembalikan `true` setelah durasi minimum (ms) berlalu.
 * Dipakai supaya Splash Screen tidak "berkedip" sekejap jika proses
 * bootstrap (cek AsyncStorage) selesai lebih cepat dari animasinya.
 */
export function useMinDelay(ms = 1200) {
  const [elapsed, setElapsed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setElapsed(true), ms);
    return () => clearTimeout(timer);
  }, [ms]);

  return elapsed;
}

export default useMinDelay;
