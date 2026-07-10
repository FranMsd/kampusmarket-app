import React, { useRef } from 'react';
import { View, Text, Image, Pressable, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { formatIDR } from '../utils/currency';
import { getCategoryLabel } from '../api/productsApi';

/**
 * Kartu produk — dipakai berulang di FlatList Katalog & Wishlist.
 * Didesain seperti label harga gantung kios bekas: border putus-putus
 * (garis gunting), "lubang gantungan" bulat di sudut atas, shadow
 * halus modern, dan animasi kecil saat ditekan / wishlist diketuk.
 *
 * Dibungkus React.memo — kartu produk dirender berpuluh kali dalam
 * FlatList grid, jadi mencegah re-render yang tidak perlu penting
 * untuk performa scroll yang mulus.
 */
function ProductCard({ product, onPress, isWishlisted, onToggleWishlist, onAddToCart }) {
  const { colors, radius, spacing, typography, cardShadow } = useTheme();
  const styles = createStyles(colors, radius, spacing, typography, cardShadow);

  const pressScale = useRef(new Animated.Value(1)).current;
  const heartScale = useRef(new Animated.Value(1)).current;

  const isLowStock = product.stock !== undefined && product.stock <= 5 && product.stock > 0;
  const isOutOfStock = product.stock === 0;

  function animatePressIn() {
    Animated.spring(pressScale, { toValue: 0.97, useNativeDriver: true, speed: 40 }).start();
  }
  function animatePressOut() {
    Animated.spring(pressScale, { toValue: 1, useNativeDriver: true, speed: 40 }).start();
  }

  function handleToggleWishlist() {
    // Animasi kecil "pop" saat ikon hati ditekan.
    Animated.sequence([
      Animated.spring(heartScale, { toValue: 1.35, useNativeDriver: true, speed: 60 }),
      Animated.spring(heartScale, { toValue: 1, useNativeDriver: true, speed: 30 }),
    ]).start();
    onToggleWishlist?.();
  }

  return (
    <Animated.View style={{ transform: [{ scale: pressScale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={animatePressIn}
        onPressOut={animatePressOut}
        style={styles.card}
      >
        {/* "Lubang gantungan" label harga */}
        <View style={styles.punchHole} />

        <View style={styles.imageWrap}>
          <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />

          <View style={styles.actionColumn}>
            {onToggleWishlist ? (
              <Pressable onPress={handleToggleWishlist} hitSlop={8} style={styles.actionButton}>
                <Animated.View style={{ transform: [{ scale: heartScale }] }}>
                  <Ionicons
                    name={isWishlisted ? 'heart' : 'heart-outline'}
                    size={16}
                    color={isWishlisted ? colors.stampRed : colors.ink}
                  />
                </Animated.View>
              </Pressable>
            ) : null}
            {onAddToCart && !isOutOfStock ? (
              <Pressable onPress={onAddToCart} hitSlop={8} style={styles.actionButton}>
                <Ionicons name="add-circle" size={20} color={colors.stampOrange} />
              </Pressable>
            ) : null}
          </View>

          {isOutOfStock ? (
            <View style={styles.stockBadgeOut}>
              <Text style={styles.stockBadgeText}>HABIS</Text>
            </View>
          ) : isLowStock ? (
            <View style={styles.stockBadgeLow}>
              <Text style={styles.stockBadgeText}>SISA {product.stock}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.body}>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryPillText} numberOfLines={1}>
              {getCategoryLabel(product.category)}
            </Text>
          </View>

          <Text style={typography.cardTitle} numberOfLines={1}>
            {product.title}
          </Text>

          <View style={styles.ratingRow}>
            <Ionicons name="star" size={11} color={colors.gold} />
            <Text style={styles.ratingText}>{product.rating?.toFixed(1) ?? '-'}</Text>
            <Text style={styles.brandText} numberOfLines={1}>
              {product.brand ? `· ${product.brand}` : ''}
            </Text>
          </View>

          <View style={styles.priceDashedRule} />

          <Text style={typography.price} numberOfLines={1}>
            {formatIDR(product.price)}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

function createStyles(colors, radius, spacing, typography, cardShadow) {
  return StyleSheet.create({
    card: {
      flex: 1,
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.line,
      overflow: 'hidden',
      margin: spacing.xs,
      ...cardShadow,
    },
    punchHole: {
      position: 'absolute',
      top: 6,
      left: '50%',
      marginLeft: -6,
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: colors.paper,
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.line,
      zIndex: 2,
    },
    imageWrap: {
      width: '100%',
      aspectRatio: 1.15,
      backgroundColor: colors.paperDark,
    },
    image: {
      width: '100%',
      height: '100%',
    },
    actionColumn: {
      position: 'absolute',
      top: 8,
      right: 8,
      gap: 6,
      alignItems: 'center',
    },
    actionButton: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: 'rgba(255,251,240,0.92)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    stockBadgeOut: {
      position: 'absolute',
      bottom: 8,
      left: 8,
      backgroundColor: colors.stampRed,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: radius.sm,
    },
    stockBadgeLow: {
      position: 'absolute',
      bottom: 8,
      left: 8,
      backgroundColor: colors.stampOrange,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: radius.sm,
    },
    stockBadgeText: {
      fontSize: 9,
      fontWeight: '800',
      color: colors.surface,
      letterSpacing: 0.4,
    },
    body: {
      padding: spacing.sm,
      paddingTop: 10,
    },
    categoryPill: {
      alignSelf: 'flex-start',
      backgroundColor: colors.stampBlueSoft,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: radius.sm,
      marginBottom: 4,
      maxWidth: '100%',
    },
    categoryPillText: {
      fontSize: 9,
      fontWeight: '700',
      color: colors.stampBlue,
      textTransform: 'capitalize',
    },
    ratingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
      gap: 3,
    },
    ratingText: {
      fontSize: 11,
      fontWeight: '700',
      color: colors.inkSoft,
    },
    brandText: {
      fontSize: 11,
      color: colors.muted,
      flexShrink: 1,
    },
    priceDashedRule: {
      borderBottomWidth: 1,
      borderStyle: 'dashed',
      borderBottomColor: colors.line,
      marginVertical: 6,
    },
  });
}

function areEqual(prevProps, nextProps) {
  return (
    prevProps.product.id === nextProps.product.id &&
    prevProps.isWishlisted === nextProps.isWishlisted &&
    prevProps.product.stock === nextProps.product.stock
  );
}

export default React.memo(ProductCard, areEqual);
