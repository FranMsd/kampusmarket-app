import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';

/**
 * Chip filter kategori — dipakai berulang di deretan horizontal
 * ScrollView pada Katalog Produk. Gaya "tag gantung kecil" dengan
 * outline putus-putus saat tidak aktif, solid saat aktif/terpilih.
 *
 * Teks dibuat lebih besar & tegas + ikon pendamping supaya kategori
 * langsung jelas terbaca sekilas pandang, tanpa dipotong.
 */
export default function CategoryChip({ label, icon, active, onPress }) {
  const { colors, radius } = useTheme();
  const styles = createStyles(colors, radius);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        active ? styles.chipActive : styles.chipInactive,
        pressed && { opacity: 0.8 },
      ]}
    >
      {icon ? (
        <Ionicons
          name={icon}
          size={15}
          color={active ? colors.paper : colors.ink}
          style={styles.icon}
        />
      ) : null}
      <Text style={[styles.label, active && styles.labelActive]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

function createStyles(colors, radius) {
  return StyleSheet.create({
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 14,
      paddingVertical: 9,
      borderRadius: radius.pill,
      marginRight: 9,
    },
    chipActive: {
      backgroundColor: colors.ink,
    },
    chipInactive: {
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.line,
    },
    icon: {
      marginRight: 6,
    },
    label: {
      fontSize: 13.5,
      fontWeight: '800',
      color: colors.ink,
      letterSpacing: 0.1,
    },
    labelActive: {
      color: colors.paper,
    },
  });
}
