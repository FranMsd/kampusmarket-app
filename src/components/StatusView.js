import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from './PrimaryButton';
import { useTheme } from '../hooks/useTheme';

/**
 * Komponen status reusable — dipakai untuk merepresentasikan status
 * "error" dan "empty" secara jelas dan menarik (bukan sekadar teks
 * polos). Status 'loading' SENGAJA tidak lagi ditangani di sini —
 * digantikan oleh <SkeletonGrid /> yang lebih modern (lihat HomeScreen).
 *
 * type: 'error' | 'empty'
 */
export default function StatusView({ type, message, onRetry, emoji, title }) {
  const { colors, spacing } = useTheme();
  const styles = createStyles(colors, spacing);

  if (type === 'error') {
    return (
      <View style={styles.container}>
        <View style={styles.iconCircleError}>
          <Ionicons name="cloud-offline-outline" size={30} color={colors.stampRed} />
        </View>
        <Text style={styles.title}>Tidak dapat terhubung ke server</Text>
        <Text style={styles.subtitle}>
          {message || 'Terjadi kesalahan saat mengambil data. Coba lagi.'}
        </Text>
        {onRetry ? (
          <PrimaryButton
            label="Try Again"
            variant="outline"
            onPress={onRetry}
            style={{ marginTop: spacing.md }}
          />
        ) : null}
      </View>
    );
  }

  // empty
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{emoji || '🔎'}</Text>
      <Text style={styles.title}>{title || 'Tidak ada hasil'}</Text>
      <Text style={styles.subtitle}>
        {message || 'Coba ubah kata kunci pencarian atau kategori.'}
      </Text>
    </View>
  );
}

function createStyles(colors, spacing) {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.xl,
    },
    iconCircleError: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: colors.stampRedSoft,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.md,
    },
    emoji: {
      fontSize: 44,
      marginBottom: spacing.sm,
    },
    title: {
      fontSize: 16,
      fontWeight: '800',
      color: colors.ink,
      marginTop: spacing.sm,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: 13,
      color: colors.inkSoft,
      textAlign: 'center',
      marginTop: 4,
      lineHeight: 19,
    },
  });
}
