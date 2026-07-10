import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../components/PrimaryButton';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../hooks/useTheme';
import { DEFAULT_STUDENT_INFO } from '../constants/appInfo';

function MenuRow({ icon, label, onPress, colors, styles, destructive }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.menuRow, pressed && { opacity: 0.7 }]}
    >
      <View style={styles.menuRowLeft}>
        <View style={[styles.menuIconWrap, destructive && styles.menuIconWrapDanger]}>
          <Ionicons
            name={icon}
            size={16}
            color={destructive ? colors.stampRed : colors.stampBlue}
          />
        </View>
        <Text style={[styles.menuLabel, destructive && { color: colors.stampRed }]}>
          {label}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color={colors.muted} />
    </Pressable>
  );
}

export default function ProfileScreen({ navigation }) {
  const { colors, spacing, radius, typography, ticketDashedBorder } = useTheme();
  const { user, logout } = useAuth();
  const { items } = useWishlist();
  const { totalItems } = useCart();
  const styles = createStyles(colors, spacing, radius);

  const initials = (user?.name || user?.email || '?').charAt(0).toUpperCase();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={typography.title}>Profil</Text>
      </View>

      {/* Kartu profil ala "kartu anggota kios" */}
      <View style={[styles.card, ticketDashedBorder]}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <Text style={styles.name}>{user?.name || 'Pengguna KampusMarket'}</Text>
        <Text style={styles.email}>{user?.email}</Text>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={typography.label}>NPM</Text>
            <Text style={styles.infoValue}>{DEFAULT_STUDENT_INFO.npm}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={typography.label}>Program Studi</Text>
            <Text style={styles.infoValue}>{DEFAULT_STUDENT_INFO.prodi}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.statRow}>
          <View style={styles.statItem}>
            <Ionicons name="heart" size={16} color={colors.stampRed} />
            <Text style={styles.statValue}>{items.length}</Text>
            <Text style={styles.statLabel}>Wishlist</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="bag-handle" size={16} color={colors.stampOrange} />
            <Text style={styles.statValue}>{totalItems}</Text>
            <Text style={styles.statLabel}>Keranjang</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="ribbon-outline" size={16} color={colors.stampBlue} />
            <Text style={styles.statValue}>Member</Text>
            <Text style={styles.statLabel}>Status</Text>
          </View>
        </View>
      </View>

      {/* Menu navigasi */}
      <View style={[styles.menuCard, ticketDashedBorder]}>
        <MenuRow
          icon="heart-outline"
          label="Wishlist Saya"
          onPress={() => navigation.navigate('Wishlist')}
          colors={colors}
          styles={styles}
        />
        <View style={styles.menuSeparator} />
        <MenuRow
          icon="settings-outline"
          label="Settings"
          onPress={() => navigation.navigate('Settings')}
          colors={colors}
          styles={styles}
        />
        <View style={styles.menuSeparator} />
        <MenuRow
          icon="information-circle-outline"
          label="Tentang Aplikasi"
          onPress={() => navigation.navigate('About')}
          colors={colors}
          styles={styles}
        />
      </View>

      <PrimaryButton
        label="Keluar"
        variant="outline"
        onPress={logout}
        icon={<Ionicons name="log-out-outline" size={16} color={colors.stampOrange} />}
        style={{ marginTop: spacing.lg }}
      />
    </ScrollView>
  );
}

function createStyles(colors, spacing, radius) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.paper,
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xl,
    },
    header: {
      paddingTop: spacing.lg,
      paddingBottom: spacing.md,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      padding: spacing.lg,
      alignItems: 'center',
    },
    avatar: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: colors.ink,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.sm,
    },
    avatarText: {
      fontSize: 24,
      fontWeight: '800',
      color: colors.paper,
    },
    name: {
      fontSize: 17,
      fontWeight: '800',
      color: colors.ink,
    },
    email: {
      fontSize: 13,
      color: colors.inkSoft,
      marginTop: 2,
    },
    infoRow: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-evenly',
      marginTop: spacing.md,
    },
    infoItem: {
      alignItems: 'center',
    },
    infoValue: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.ink,
      marginTop: 3,
    },
    divider: {
      width: '100%',
      borderBottomWidth: 1,
      borderStyle: 'dashed',
      borderBottomColor: colors.line,
      marginVertical: spacing.md,
    },
    statRow: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-evenly',
    },
    statItem: {
      alignItems: 'center',
      gap: 2,
    },
    statValue: {
      fontSize: 15,
      fontWeight: '800',
      color: colors.ink,
      marginTop: 2,
    },
    statLabel: {
      fontSize: 11,
      color: colors.muted,
    },
    menuCard: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      marginTop: spacing.lg,
      paddingHorizontal: spacing.md,
    },
    menuRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 14,
    },
    menuRowLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    menuIconWrap: {
      width: 32,
      height: 32,
      borderRadius: radius.sm,
      backgroundColor: colors.stampBlueSoft,
      alignItems: 'center',
      justifyContent: 'center',
    },
    menuIconWrapDanger: {
      backgroundColor: colors.stampRedSoft,
    },
    menuLabel: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.ink,
    },
    menuSeparator: {
      height: 1,
      backgroundColor: colors.line,
      opacity: 0.6,
    },
  });
}
