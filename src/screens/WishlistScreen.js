import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ProductCard from '../components/ProductCard';
import StatusView from '../components/StatusView';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../hooks/useTheme';

export default function WishlistScreen() {
  const navigation = useNavigation();
  const { colors, spacing, typography } = useTheme();
  const { items, isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const styles = createStyles(colors, spacing);

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={typography.title}>Wishlist Saya</Text>
        <Text style={styles.subtitle}>
          {items.length > 0
            ? `${items.length} barang disimpan`
            : 'Belum ada barang yang disimpan'}
        </Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={items.length > 0 ? styles.columnWrapper : undefined}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate('Home', {
                screen: 'ProductDetail',
                params: { product: item },
              })
            }
            isWishlisted={isWishlisted(item.id)}
            onToggleWishlist={() => toggleWishlist(item)}
            onAddToCart={() => addToCart(item, 1)}
          />
        )}
        ListEmptyComponent={
          <StatusView
            type="empty"
            emoji="❤️"
            title="Belum ada produk favorit."
            message="Tambahkan produk favoritmu sekarang dengan ketuk ikon hati di Katalog."
          />
        }
      />
    </View>
  );
}

function createStyles(colors, spacing) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.paper,
    },
    header: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
      paddingBottom: spacing.sm,
    },
    subtitle: {
      fontSize: 13,
      color: colors.inkSoft,
      marginTop: 4,
    },
    listContent: {
      paddingHorizontal: spacing.md,
      paddingBottom: spacing.xl,
      flexGrow: 1,
    },
    columnWrapper: {
      paddingHorizontal: spacing.xs,
    },
  });
}
