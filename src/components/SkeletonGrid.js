import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../hooks/useTheme';

/**
 * Skeleton placeholder untuk SATU kartu produk — dipakai berulang
 * di SkeletonGrid. Menggantikan teks "Loading..." dengan bentuk kartu
 * kosong yang "berkedip" halus (shimmer), pola loading modern yang
 * dipakai marketplace seperti Shopee/Tokopedia.
 */
function SkeletonCard() {
  const { colors, radius, spacing } = useTheme();
  const styles = createCardStyles(colors, radius, spacing);
  const shimmer = useShimmer();

  return (
    <View style={styles.card}>
      <Animated.View style={[styles.imageBlock, { opacity: shimmer }]} />
      <View style={styles.body}>
        <Animated.View style={[styles.lineWide, { opacity: shimmer }]} />
        <Animated.View style={[styles.lineNarrow, { opacity: shimmer }]} />
        <Animated.View style={[styles.linePrice, { opacity: shimmer }]} />
      </View>
    </View>
  );
}

/**
 * Grid skeleton — dipakai menggantikan FlatList saat status masih
 * 'loading', supaya bentuknya konsisten dengan grid produk asli
 * (2 kolom) dan tidak terasa "meloncat" saat data selesai dimuat.
 */
export default function SkeletonGrid({ count = 6 }) {
  const { spacing } = useTheme();
  const items = Array.from({ length: count });

  return (
    <View style={[styles.grid, { paddingHorizontal: spacing.md }]}>
      {items.map((_, index) => (
        <View key={index} style={styles.gridItem}>
          <SkeletonCard />
        </View>
      ))}
    </View>
  );
}

function useShimmer() {
  const value = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(value, { toValue: 1, duration: 650, useNativeDriver: true }),
        Animated.timing(value, { toValue: 0.4, duration: 650, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [value]);
  return value;
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingTop: 4,
  },
  gridItem: {
    width: '50%',
  },
});

function createCardStyles(colors, radius, spacing) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      borderWidth: 1.5,
      borderColor: colors.line,
      overflow: 'hidden',
      margin: spacing.xs,
    },
    imageBlock: {
      width: '100%',
      aspectRatio: 1.15,
      backgroundColor: colors.paperDark,
    },
    body: {
      padding: spacing.sm,
      paddingTop: 10,
    },
    lineWide: {
      height: 12,
      borderRadius: 6,
      backgroundColor: colors.paperDark,
      marginBottom: 8,
      width: '90%',
    },
    lineNarrow: {
      height: 10,
      borderRadius: 5,
      backgroundColor: colors.paperDark,
      marginBottom: 10,
      width: '55%',
    },
    linePrice: {
      height: 14,
      borderRadius: 7,
      backgroundColor: colors.paperDark,
      width: '65%',
    },
  });
}
