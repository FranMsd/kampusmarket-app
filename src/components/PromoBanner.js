import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';

/**
 * Banner promo di Home — gaya modern (seperti banner di Shopee/Tokopedia)
 * tapi tetap memakai identitas visual kraft-paper KampusMarket (bukan
 * gradient biru-oranye generik).
 */
export default function PromoBanner() {
  const { colors, radius, spacing, cardShadow } = useTheme();
  const styles = createStyles(colors, radius, spacing, cardShadow);

  return (
    <View style={styles.banner}>
      <View style={styles.textBlock}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>KHUSUS MAHASISWA</Text>
        </View>
        <Text style={styles.title}>Jual-Beli Lebih Hemat</Text>
        <Text style={styles.subtitle}>
          Temukan barang bekas berkualitas dari teman satu kampus.
        </Text>
      </View>
      <View style={styles.iconWrap}>
        <Ionicons name="pricetags" size={34} color={colors.paper} />
      </View>
    </View>
  );
}

function createStyles(colors, radius, spacing, cardShadow) {
  return StyleSheet.create({
    banner: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.ink,
      borderRadius: radius.lg,
      marginHorizontal: spacing.lg,
      marginTop: spacing.md,
      padding: spacing.lg,
      ...cardShadow,
    },
    textBlock: {
      flex: 1,
      paddingRight: spacing.sm,
    },
    badge: {
      alignSelf: 'flex-start',
      backgroundColor: colors.stampOrange,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: radius.sm,
      marginBottom: 8,
    },
    badgeText: {
      fontSize: 9.5,
      fontWeight: '800',
      color: colors.surface,
      letterSpacing: 0.5,
    },
    title: {
      fontSize: 17,
      fontWeight: '800',
      color: colors.paper,
      marginBottom: 4,
    },
    subtitle: {
      fontSize: 12.5,
      color: colors.paperDark,
      lineHeight: 17,
    },
    iconWrap: {
      width: 56,
      height: 56,
      borderRadius: radius.md,
      backgroundColor: 'rgba(255,255,255,0.12)',
      alignItems: 'center',
      justifyContent: 'center',
      transform: [{ rotate: '-6deg' }],
    },
  });
}
