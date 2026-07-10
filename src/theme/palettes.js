// ============================================================
// PALETTES — identitas visual "kios pasar kampus" (kraft paper),
// tersedia dalam mode Light & Dark. Palet TIDAK diganti ke tema
// generik Shopee/Tokopedia (biru-oranye) — hanya pola UX-nya yang
// dimodernisasi (banner, section, search bar, shadow, dsb.) sesuai
// permintaan, sementara identitas warna KampusMarket dipertahankan.
// ============================================================

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export const radius = { sm: 8, md: 14, lg: 20, xl: 26, pill: 999 };

// --- Mode Terang (default) — kraft paper hangat ---
export const lightColors = {
  mode: 'light',
  paper: '#F2E8D0',
  paperDark: '#E8D9B5',
  surface: '#FFFBF0',
  surfaceAlt: '#FBF3E2',
  ink: '#2B2318',
  inkSoft: '#6B5F4C',
  muted: '#948A74',
  line: '#D8C7A1',

  stampOrange: '#C1440E',
  stampOrangeSoft: '#F0D2BE',
  stampGreen: '#2F6F4F',
  stampGreenSoft: '#DCE9DE',
  stampBlue: '#2E4C6D',
  stampBlueSoft: '#DCE3EC',
  stampRed: '#A6342A',
  stampRedSoft: '#F1D9D5',

  gold: '#B8860B',
  overlay: 'rgba(43,35,24,0.5)',
  shadow: '#2B2318',
};

// --- Mode Gelap — "kios malam hari": kertas kraft jadi kertas gelap
// berkarbon, tinta jadi krem, aksen terracotta tetap jadi ciri khas ---
export const darkColors = {
  mode: 'dark',
  paper: '#1B1712',
  paperDark: '#141110',
  surface: '#242019',
  surfaceAlt: '#2C271E',
  ink: '#F2E8D0',
  inkSoft: '#C9BB9E',
  muted: '#8C8271',
  line: '#4A4030',

  stampOrange: '#E2793D',
  stampOrangeSoft: '#3B2A1E',
  stampGreen: '#5FAE84',
  stampGreenSoft: '#22332A',
  stampBlue: '#7FA5CE',
  stampBlueSoft: '#212E3D',
  stampRed: '#E17A6E',
  stampRedSoft: '#3A2422',

  gold: '#E0B84A',
  overlay: 'rgba(0,0,0,0.6)',
  shadow: '#000000',
};

/**
 * Typography bergantung pada warna tema aktif (mis. warna teks judul
 * berubah antara light/dark), jadi dibuat sebagai fungsi, bukan objek
 * statis — dipanggil ulang setiap kali tema berganti.
 */
export function getTypography(colors) {
  return {
    brand: {
      fontSize: 22,
      fontWeight: '900',
      color: colors.ink,
      letterSpacing: 0.5,
    },
    title: {
      fontSize: 24,
      fontWeight: '800',
      color: colors.ink,
    },
    sectionTitle: {
      fontSize: 17,
      fontWeight: '800',
      color: colors.ink,
    },
    cardTitle: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.ink,
    },
    price: {
      fontFamily: 'monospace',
      fontWeight: '800',
      fontSize: 15,
      color: colors.stampOrange,
    },
    label: {
      fontSize: 10,
      fontWeight: '800',
      color: colors.inkSoft,
      textTransform: 'uppercase',
      letterSpacing: 0.8,
    },
    mono: {
      fontFamily: 'monospace',
      fontSize: 12,
    },
  };
}

/**
 * Border putus-putus khas "garis gunting tiket" — dibuat sebagai
 * fungsi karena warnanya (colors.line) berbeda antar tema.
 */
export function getTicketDashedBorder(colors) {
  return {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.line,
  };
}

// Shadow halus modern — dipisah per tema karena warna shadow di
// dark mode idealnya lebih pekat/hitam murni.
export function getCardShadow(colors) {
  return {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: colors.mode === 'dark' ? 0.35 : 0.08,
    shadowRadius: 10,
    elevation: 3,
  };
}
