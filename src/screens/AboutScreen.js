import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { APP_INFO } from '../constants/appInfo';

export default function AboutScreen({ navigation }) {
  const { colors, spacing, radius, typography, ticketDashedBorder } = useTheme();
  const styles = createStyles(colors, spacing, radius);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={8} style={styles.backButton}>
          <Ionicons name="arrow-back" size={20} color={colors.ink} />
        </Pressable>
        <Text style={typography.title}>Tentang</Text>
      </View>

      <View style={[styles.card, ticketDashedBorder]}>
        <View style={styles.logoBadge}>
          <Ionicons name="storefront" size={34} color={colors.paper} />
        </View>
        <Text style={styles.appName}>{APP_INFO.name}</Text>
        <Text style={styles.version}>Versi {APP_INFO.version}</Text>

        <View style={styles.divider} />

        <Text style={styles.description}>{APP_INFO.description}</Text>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={typography.label}>Dikembangkan Oleh</Text>
          <Text style={styles.infoValue}>{APP_INFO.developer}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={typography.label}>Tahun</Text>
          <Text style={styles.infoValue}>{APP_INFO.year}</Text>
        </View>
      </View>

      <Text style={styles.footnote}>
        Dibuat untuk tugas akhir Praktikum Pemrograman Mobile.{'\n'}© {APP_INFO.year}{' '}
        {APP_INFO.name}.
      </Text>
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
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingTop: spacing.lg,
      paddingBottom: spacing.md,
    },
    backButton: {
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderColor: colors.line,
      alignItems: 'center',
      justifyContent: 'center',
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      padding: spacing.lg,
      alignItems: 'center',
    },
    logoBadge: {
      width: 68,
      height: 68,
      borderRadius: radius.lg,
      backgroundColor: colors.ink,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.sm,
      transform: [{ rotate: '-4deg' }],
    },
    appName: {
      fontSize: 19,
      fontWeight: '800',
      color: colors.ink,
    },
    version: {
      fontSize: 12.5,
      color: colors.muted,
      marginTop: 2,
      fontFamily: 'monospace',
    },
    divider: {
      width: '100%',
      borderBottomWidth: 1,
      borderStyle: 'dashed',
      borderBottomColor: colors.line,
      marginVertical: spacing.md,
    },
    description: {
      fontSize: 13.5,
      color: colors.inkSoft,
      lineHeight: 20,
      textAlign: 'center',
    },
    infoRow: {
      width: '100%',
      marginBottom: spacing.sm,
    },
    infoValue: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.ink,
      marginTop: 3,
    },
    footnote: {
      textAlign: 'center',
      fontSize: 11.5,
      color: colors.muted,
      marginTop: spacing.lg,
      lineHeight: 17,
    },
  });
}
