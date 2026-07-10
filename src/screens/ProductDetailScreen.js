import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Pressable,
  Alert,
  Share,
  Linking,
  Animated,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../components/PrimaryButton';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../hooks/useTheme';
import { useFadeScale } from '../hooks/useFadeScale';
import { getCategoryLabel } from '../api/productsApi';
import { formatIDR } from '../utils/currency';

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const { colors, radius, spacing, typography, ticketDashedBorder } = useTheme();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const wishlisted = isWishlisted(product.id);
  const { width } = useWindowDimensions();
  const fadeIn = useFadeScale({ duration: 350 });

  const styles = createStyles(colors, radius, spacing, typography, ticketDashedBorder);

  const images = product.images?.length ? product.images : [product.thumbnail];
  const [activeImage, setActiveImage] = useState(images[0]);
  const [quantity, setQuantity] = useState(1);

  const isOutOfStock = product.stock === 0;
  const maxQty = product.stock > 0 ? product.stock : 1;
  const discountedPriceUSD =
    product.discountPercentage > 0
      ? product.price * (1 - product.discountPercentage / 100)
      : product.price;

  function handleAddToCart() {
    addToCart(product, quantity);
    Alert.alert(
      'Ditambahkan ke Keranjang',
      `${quantity}x ${product.title} berhasil ditambahkan.`,
      [{ text: 'OK' }]
    );
  }

  function handleBuyNow() {
    addToCart(product, quantity);
    navigation.navigate('Cart');
  }

  async function handleShare() {
    try {
      await Share.share({
        message: `Lihat "${product.title}" di KampusMarket seharga ${formatIDR(
          discountedPriceUSD
        )}!`,
      });
    } catch (error) {
      // Pengguna membatalkan share atau share gagal — abaikan dengan tenang.
    }
  }

  function handleContactSeller() {
    // Simulasi kontak penjual — buka WhatsApp dengan pesan template.
    const message = encodeURIComponent(
      `Halo, saya tertarik dengan "${product.title}" di KampusMarket. Apakah masih tersedia?`
    );
    Linking.openURL(`https://wa.me/6280000000000?text=${message}`).catch(() => {
      Alert.alert('Tidak bisa membuka WhatsApp', 'Pastikan WhatsApp terpasang di perangkat Anda.');
    });
  }

  return (
    <Animated.View style={[styles.screen, fadeIn.style]}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <View style={[styles.imageHero, { height: width * 0.95 }]}>
          <Image source={{ uri: activeImage }} style={styles.heroImage} resizeMode="cover" />

          <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={20} color={colors.ink} />
          </Pressable>

          <View style={styles.heroActionRow}>
            <Pressable style={styles.heroActionButton} onPress={handleShare}>
              <Ionicons name="share-social-outline" size={19} color={colors.ink} />
            </Pressable>
            <Pressable style={styles.heroActionButton} onPress={() => toggleWishlist(product)}>
              <Ionicons
                name={wishlisted ? 'heart' : 'heart-outline'}
                size={20}
                color={wishlisted ? colors.stampRed : colors.ink}
              />
            </Pressable>
          </View>
        </View>

        {images.length > 1 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.thumbRow}
          >
            {images.slice(0, 6).map((img, idx) => (
              <Pressable key={idx} onPress={() => setActiveImage(img)}>
                <Image
                  source={{ uri: img }}
                  style={[styles.thumb, activeImage === img && styles.thumbActive]}
                />
              </Pressable>
            ))}
          </ScrollView>
        ) : null}

        <View style={styles.content}>
          <View style={styles.categoryTag}>
            <Text style={styles.categoryTagText}>{getCategoryLabel(product.category)}</Text>
          </View>

          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.metaRow}>
            <Ionicons name="star" size={14} color={colors.gold} />
            <Text style={styles.metaText}>{product.rating?.toFixed(1)} rating</Text>
            <Text style={styles.metaDot}>·</Text>
            <Text style={styles.metaText}>{product.brand}</Text>
            <Text style={styles.metaDot}>·</Text>
            <Text style={[styles.metaText, isOutOfStock && { color: colors.stampRed }]}>
              {isOutOfStock ? 'Stok habis' : `Stok ${product.stock}`}
            </Text>
          </View>

          {/* Label harga ala tiket gantung */}
          <View style={[styles.priceTicket, ticketDashedBorder]}>
            <View style={styles.priceTicketHole} />
            {product.discountPercentage > 0 ? (
              <>
                <Text style={styles.priceOld}>{formatIDR(product.price)}</Text>
                <Text style={styles.priceNew}>{formatIDR(discountedPriceUSD)}</Text>
                <View style={styles.discountBadge}>
                  <Text style={styles.discountBadgeText}>
                    -{Math.round(product.discountPercentage)}%
                  </Text>
                </View>
              </>
            ) : (
              <Text style={styles.priceNew}>{formatIDR(product.price)}</Text>
            )}
          </View>

          {!isOutOfStock ? (
            <View style={styles.qtyRow}>
              <Text style={typography.label}>Jumlah</Text>
              <View style={styles.qtyStepper}>
                <Pressable
                  onPress={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={styles.qtyButton}
                  hitSlop={8}
                >
                  <Ionicons name="remove" size={16} color={colors.ink} />
                </Pressable>
                <Text style={styles.qtyValue}>{quantity}</Text>
                <Pressable
                  onPress={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                  style={styles.qtyButton}
                  hitSlop={8}
                >
                  <Ionicons name="add" size={16} color={colors.ink} />
                </Pressable>
              </View>
            </View>
          ) : null}

          <Text style={styles.sectionLabel}>Deskripsi</Text>
          <Text style={styles.description}>{product.description}</Text>

          <Pressable style={styles.contactSellerButton} onPress={handleContactSeller}>
            <Ionicons name="chatbubble-ellipses-outline" size={17} color={colors.stampGreen} />
            <Text style={styles.contactSellerText}>Hubungi Penjual</Text>
          </Pressable>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <PrimaryButton
          label=""
          variant={wishlisted ? 'primary' : 'outline'}
          onPress={() => toggleWishlist(product)}
          icon={
            <Ionicons
              name={wishlisted ? 'heart' : 'heart-outline'}
              size={18}
              color={wishlisted ? colors.surface : colors.stampOrange}
            />
          }
          style={styles.wishlistBottomButton}
        />
        <PrimaryButton
          label="+ Keranjang"
          variant="outline"
          onPress={handleAddToCart}
          disabled={isOutOfStock}
          style={{ flex: 1 }}
        />
        <PrimaryButton
          label="Beli Sekarang"
          variant="primary"
          onPress={handleBuyNow}
          disabled={isOutOfStock}
          style={{ flex: 1 }}
        />
      </View>
    </Animated.View>
  );
}

function createStyles(colors, radius, spacing, typography, ticketDashedBorder) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.paper,
    },
    imageHero: {
      width: '100%',
      backgroundColor: colors.paperDark,
    },
    heroImage: {
      width: '100%',
      height: '100%',
    },
    backButton: {
      position: 'absolute',
      top: spacing.md,
      left: spacing.md,
      width: 38,
      height: 38,
      borderRadius: 19,
      backgroundColor: 'rgba(255,251,240,0.92)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    heroActionRow: {
      position: 'absolute',
      top: spacing.md,
      right: spacing.md,
      flexDirection: 'row',
      gap: 8,
    },
    heroActionButton: {
      width: 38,
      height: 38,
      borderRadius: 19,
      backgroundColor: 'rgba(255,251,240,0.92)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    thumbRow: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
      gap: 8,
    },
    thumb: {
      width: 56,
      height: 56,
      borderRadius: radius.sm,
      marginRight: 8,
      borderWidth: 1.5,
      borderColor: 'transparent',
    },
    thumbActive: {
      borderColor: colors.stampOrange,
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.sm,
      paddingBottom: spacing.md,
    },
    categoryTag: {
      alignSelf: 'flex-start',
      backgroundColor: colors.stampBlueSoft,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: radius.sm,
      marginBottom: 8,
    },
    categoryTagText: {
      fontSize: 11,
      fontWeight: '800',
      color: colors.stampBlue,
      textTransform: 'uppercase',
      letterSpacing: 0.4,
    },
    title: {
      fontSize: 21,
      fontWeight: '800',
      color: colors.ink,
      lineHeight: 27,
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
      gap: 4,
      flexWrap: 'wrap',
    },
    metaText: {
      fontSize: 13,
      color: colors.inkSoft,
      fontWeight: '600',
    },
    metaDot: {
      color: colors.muted,
      marginHorizontal: 2,
    },
    priceTicket: {
      marginTop: spacing.md,
      backgroundColor: colors.surface,
      borderRadius: radius.md,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    priceTicketHole: {
      position: 'absolute',
      top: -7,
      left: '50%',
      marginLeft: -7,
      width: 14,
      height: 14,
      borderRadius: 7,
      backgroundColor: colors.paper,
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.line,
    },
    priceOld: {
      fontFamily: 'monospace',
      fontSize: 13,
      color: colors.muted,
      textDecorationLine: 'line-through',
    },
    priceNew: {
      fontFamily: 'monospace',
      fontSize: 19,
      fontWeight: '800',
      color: colors.stampOrange,
    },
    discountBadge: {
      backgroundColor: colors.stampGreen,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: radius.sm,
      marginLeft: 'auto',
    },
    discountBadgeText: {
      color: colors.surface,
      fontWeight: '800',
      fontSize: 11,
    },
    qtyRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: spacing.lg,
    },
    qtyStepper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderRadius: radius.pill,
      borderWidth: 1.5,
      borderColor: colors.line,
      paddingHorizontal: 4,
    },
    qtyButton: {
      width: 30,
      height: 30,
      alignItems: 'center',
      justifyContent: 'center',
    },
    qtyValue: {
      minWidth: 28,
      textAlign: 'center',
      fontSize: 14,
      fontWeight: '800',
      color: colors.ink,
    },
    sectionLabel: {
      ...typography.label,
      marginTop: spacing.lg,
      marginBottom: 6,
    },
    description: {
      fontSize: 14,
      color: colors.inkSoft,
      lineHeight: 21,
    },
    contactSellerButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      marginTop: spacing.lg,
      paddingVertical: 12,
      borderRadius: radius.md,
      borderWidth: 1.5,
      borderColor: colors.stampGreen,
      backgroundColor: colors.stampGreenSoft,
    },
    contactSellerText: {
      fontSize: 14,
      fontWeight: '800',
      color: colors.stampGreen,
    },
    bottomBar: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: spacing.md,
      paddingBottom: spacing.lg,
      borderTopWidth: 1,
      borderTopColor: colors.line,
      backgroundColor: colors.paper,
      gap: 8,
    },
    wishlistBottomButton: {
      paddingHorizontal: 14,
    },
  });
}
