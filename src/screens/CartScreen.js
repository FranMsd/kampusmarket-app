import React, { useState } from 'react';
import { View, Text, FlatList, Image, Pressable, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../components/PrimaryButton';
import StatusView from '../components/StatusView';
import { useCart } from '../context/CartContext';
import { useTheme } from '../hooks/useTheme';
import { formatIDR } from '../utils/currency';

function CartRow({ entry, onIncrease, onDecrease, onRemove, colors, radius, spacing, typography }) {
  const { product, quantity } = entry;
  const subtotalUSD = product.price * quantity;
  const styles = createRowStyles(colors, radius, spacing);

  return (
    <View style={styles.row}>
      <Image source={{ uri: product.thumbnail }} style={styles.rowImage} />
      <View style={styles.rowBody}>
        <Text style={typography.cardTitle} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={[typography.price, { fontSize: 13 }]}>{formatIDR(product.price)}</Text>

        <View style={styles.rowFooter}>
          <View style={styles.stepper}>
            <Pressable onPress={onDecrease} style={styles.stepperButton} hitSlop={8}>
              <Ionicons name="remove" size={14} color={colors.ink} />
            </Pressable>
            <Text style={styles.stepperValue}>{quantity}</Text>
            <Pressable onPress={onIncrease} style={styles.stepperButton} hitSlop={8}>
              <Ionicons name="add" size={14} color={colors.ink} />
            </Pressable>
          </View>

          <Text style={styles.subtotal}>{formatIDR(subtotalUSD)}</Text>
        </View>
      </View>

      <Pressable onPress={onRemove} hitSlop={8} style={styles.removeButton}>
        <Ionicons name="trash-outline" size={17} color={colors.stampRed} />
      </Pressable>
    </View>
  );
}

export default function CartScreen() {
  const { colors, radius, spacing, typography } = useTheme();
  const { items, totalItems, totalPriceUSD, updateQuantity, removeFromCart, clearCart, getQuantity } =
    useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const styles = createStyles(colors, spacing);

  function handleCheckout() {
    setCheckingOut(true);
    // Tidak ada backend pembayaran sungguhan — proses checkout
    // disimulasikan, lalu keranjang dikosongkan setelah "berhasil".
    setTimeout(() => {
      setCheckingOut(false);
      Alert.alert(
        'Pesanan Berhasil Dibuat! 🎉',
        `${totalItems} barang senilai ${formatIDR(totalPriceUSD)} akan segera diproses penjual. Silakan koordinasikan pengambilan/pengiriman langsung dengan penjual.`,
        [{ text: 'OK', onPress: () => clearCart() }]
      );
    }, 900);
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={typography.title}>Keranjang</Text>
        <Text style={styles.subtitle}>
          {items.length > 0 ? `${totalItems} barang di keranjang` : 'Keranjang masih kosong'}
        </Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(entry) => String(entry.product.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <CartRow
            entry={item}
            colors={colors}
            radius={radius}
            spacing={spacing}
            typography={typography}
            onIncrease={() =>
              updateQuantity(
                item.product.id,
                Math.min(getQuantity(item.product.id) + 1, item.product.stock || 99)
              )
            }
            onDecrease={() => updateQuantity(item.product.id, getQuantity(item.product.id) - 1)}
            onRemove={() => removeFromCart(item.product.id)}
          />
        )}
        ListEmptyComponent={
          <StatusView
            type="empty"
            emoji="🛒"
            title="Keranjang masih kosong."
            message="Ketuk tombol + pada produk di Katalog untuk mulai belanja."
          />
        }
      />

      {items.length > 0 ? (
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Belanja</Text>
            <Text style={styles.totalValue}>{formatIDR(totalPriceUSD)}</Text>
          </View>
          <PrimaryButton
            label="Bayar Sekarang"
            onPress={handleCheckout}
            loading={checkingOut}
            icon={<Ionicons name="checkmark-circle-outline" size={17} color={colors.surface} />}
          />
        </View>
      ) : null}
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
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xl,
      flexGrow: 1,
    },
    footer: {
      padding: spacing.lg,
      borderTopWidth: 1.5,
      borderTopColor: colors.line,
      borderStyle: 'dashed',
      backgroundColor: colors.surface,
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.sm,
    },
    totalLabel: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.inkSoft,
    },
    totalValue: {
      fontFamily: 'monospace',
      fontSize: 19,
      fontWeight: '800',
      color: colors.stampOrange,
    },
  });
}

function createRowStyles(colors, radius, spacing) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.line,
      padding: spacing.sm,
      marginBottom: spacing.sm,
      alignItems: 'flex-start',
    },
    rowImage: {
      width: 64,
      height: 64,
      borderRadius: radius.sm,
      backgroundColor: colors.paperDark,
    },
    rowBody: {
      flex: 1,
      marginLeft: spacing.sm,
    },
    rowFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 8,
    },
    stepper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.paper,
      borderRadius: radius.pill,
      borderWidth: 1.5,
      borderColor: colors.line,
      paddingHorizontal: 3,
    },
    stepperButton: {
      width: 24,
      height: 24,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stepperValue: {
      minWidth: 20,
      textAlign: 'center',
      fontSize: 12.5,
      fontWeight: '800',
      color: colors.ink,
    },
    subtotal: {
      fontFamily: 'monospace',
      fontSize: 13,
      fontWeight: '800',
      color: colors.ink,
    },
    removeButton: {
      padding: 4,
      marginLeft: 4,
    },
  });
}
