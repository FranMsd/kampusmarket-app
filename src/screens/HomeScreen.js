import React, { useEffect, useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  StyleSheet,
  RefreshControl,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProductCard from '../components/ProductCard';
import CategoryChip from '../components/CategoryChip';
import StatusView from '../components/StatusView';
import SkeletonGrid from '../components/SkeletonGrid';
import SectionHeader from '../components/SectionHeader';
import PromoBanner from '../components/PromoBanner';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';
import {
  fetchProducts,
  fetchCategoryList,
  filterCuratedProducts,
  filterCuratedCategories,
  getCategoryLabel,
  getCategoryIcon,
} from '../api/productsApi';

const HORIZONTAL_CARD_WIDTH = 148;

export default function HomeScreen({ navigation }) {
  const { colors, spacing, radius, typography } = useTheme();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart, totalItems } = useCart();
  const { user } = useAuth();

  const styles = createStyles(colors, spacing, radius);

  // --- Status pengambilan data: 'loading' | 'success' | 'error' ---
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  // --- State pencarian & filter (realtime, tanpa tombol Search) ---
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const loadData = useCallback(async () => {
    setStatus('loading');
    setErrorMessage('');
    try {
      const [productList, categoryList] = await Promise.all([
        fetchProducts({ limit: 0 }),
        fetchCategoryList(),
      ]);
      setProducts(filterCuratedProducts(productList));
      setCategories(filterCuratedCategories(categoryList));
      setStatus('success');
    } catch (error) {
      setErrorMessage(error.message);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleRefresh() {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  }

  // Realtime search + filter kategori — otomatis mengikuti tiap ketikan,
  // di-memoize supaya tidak menghitung ulang di render yang tidak relevan.
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchesQuery = product.title
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [products, searchQuery, selectedCategory]);

  const isBrowsing = searchQuery.trim().length === 0 && selectedCategory === 'all';

  const newestProducts = useMemo(
    () => [...products].sort((a, b) => b.id - a.id).slice(0, 10),
    [products]
  );
  const popularProducts = useMemo(
    () => [...products].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0)).slice(0, 10),
    [products]
  );

  const categoryOptions = useMemo(() => ['all', ...categories], [categories]);

  const firstName = (user?.name || 'Mahasiswa').split(' ')[0];

  function renderHorizontalSection(title, icon, data) {
    if (data.length === 0) return null;
    return (
      <View>
        <SectionHeader title={title} icon={icon} />
        <FlatList
          data={data}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => `h-${item.id}`}
          contentContainerStyle={styles.horizontalListContent}
          renderItem={({ item }) => (
            <View style={{ width: HORIZONTAL_CARD_WIDTH }}>
              <ProductCard
                product={item}
                onPress={() => navigation.navigate('ProductDetail', { product: item })}
                isWishlisted={isWishlisted(item.id)}
                onToggleWishlist={() => toggleWishlist(item)}
                onAddToCart={() => addToCart(item, 1)}
              />
            </View>
          )}
        />
      </View>
    );
  }

  const listHeader = (
    <View>
      {/* Header sapaan ala marketplace modern */}
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>Selamat Datang</Text>
          <Text style={styles.greeting}>Halo, {firstName} 👋</Text>
        </View>
        <View style={styles.headerIcons}>
          <Pressable
            style={styles.iconWrap}
            onPress={() => navigation.getParent()?.navigate('Wishlist')}
          >
            <Ionicons name="heart-outline" size={19} color={colors.ink} />
          </Pressable>
          <Pressable
            style={styles.iconWrap}
            onPress={() => navigation.getParent()?.navigate('Cart')}
          >
            <Ionicons name="bag-handle-outline" size={19} color={colors.ink} />
            {totalItems > 0 ? (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>
                  {totalItems > 9 ? '9+' : totalItems}
                </Text>
              </View>
            ) : null}
          </Pressable>
        </View>
      </View>

      {/* Search bar realtime — tanpa tombol Search */}
      <View style={styles.searchRow}>
        <Ionicons name="search-outline" size={18} color={colors.inkSoft} />
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Cari barang bekas... (mis. tas, sepatu)"
          placeholderTextColor={colors.muted}
          style={styles.searchInput}
        />
        {searchQuery.length > 0 ? (
          <Ionicons
            name="close-circle"
            size={18}
            color={colors.muted}
            onPress={() => setSearchQuery('')}
          />
        ) : null}
      </View>

      {status === 'success' ? (
        <>
          {isBrowsing ? <PromoBanner /> : null}

          {/* Filter kategori */}
          {categoryOptions.length > 1 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryRow}
            >
              {categoryOptions.map((cat) => (
                <CategoryChip
                  key={cat}
                  label={cat === 'all' ? 'Semua Kategori' : getCategoryLabel(cat)}
                  icon={cat === 'all' ? 'grid-outline' : getCategoryIcon(cat)}
                  active={selectedCategory === cat}
                  onPress={() => setSelectedCategory(cat)}
                />
              ))}
            </ScrollView>
          ) : null}

          {isBrowsing ? (
            <>
              {renderHorizontalSection('Produk Terbaru', null, newestProducts)}
              {renderHorizontalSection('Produk Populer', null, popularProducts)}
              <SectionHeader
                title="Semua Produk"
                subtitle={`${filteredProducts.length} barang tersedia`}
              />
            </>
          ) : (
            <SectionHeader
              title="Hasil Pencarian"
              subtitle={`${filteredProducts.length} barang ditemukan`}
            />
          )}
        </>
      ) : null}
    </View>
  );

  return (
    <View style={styles.screen}>
      {status === 'loading' ? (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View>
              <Text style={styles.eyebrow}>Selamat Datang</Text>
              <Text style={styles.greeting}>Halo, {firstName} 👋</Text>
            </View>
          </View>
          <SkeletonGrid count={6} />
        </ScrollView>
      ) : status === 'error' ? (
        <StatusView type="error" message={errorMessage} onRetry={loadData} />
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          ListHeaderComponent={listHeader}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={colors.stampOrange}
            />
          }
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { product: item })}
              isWishlisted={isWishlisted(item.id)}
              onToggleWishlist={() => toggleWishlist(item)}
              onAddToCart={() => addToCart(item, 1)}
            />
          )}
          ListEmptyComponent={
            <StatusView
              type="empty"
              emoji="🔍"
              title="Tidak ada hasil"
              message={`Tidak ada barang untuk "${searchQuery}". Coba kata kunci lain.`}
            />
          }
        />
      )}
    </View>
  );
}

function createStyles(colors, spacing, radius) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.paper,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
      paddingBottom: spacing.sm,
    },
    eyebrow: {
      fontSize: 12,
      color: colors.inkSoft,
      marginBottom: 2,
    },
    greeting: {
      fontSize: 20,
      fontWeight: '800',
      color: colors.ink,
    },
    headerIcons: {
      flexDirection: 'row',
      gap: 10,
    },
    iconWrap: {
      width: 40,
      height: 40,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderColor: colors.line,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cartBadge: {
      position: 'absolute',
      top: -4,
      right: -4,
      minWidth: 16,
      height: 16,
      borderRadius: 8,
      paddingHorizontal: 3,
      backgroundColor: colors.stampRed,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1.5,
      borderColor: colors.paper,
    },
    cartBadgeText: {
      fontSize: 8.5,
      fontWeight: '800',
      color: colors.surface,
    },
    searchRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      marginHorizontal: spacing.lg,
      borderRadius: radius.md,
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.line,
      paddingHorizontal: 12,
      paddingVertical: 9,
      gap: 8,
    },
    searchInput: {
      flex: 1,
      fontSize: 14,
      color: colors.ink,
      padding: 0,
    },
    categoryRow: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
    },
    horizontalListContent: {
      paddingHorizontal: spacing.md,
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
