import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

/**
 * Header seksi reusable — dipakai di atas tiap section Home
 * ("Produk Terbaru", "Produk Populer", "Semua Produk", dst).
 */
export default function SectionHeader({ icon, title, subtitle }) {
  const { colors, spacing, typography } = useTheme();
  const styles = createStyles(colors, spacing);

  return (
    <View style={styles.row}>
      <View>
        <Text style={typography.sectionTitle}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {icon}
    </View>
  );
}

function createStyles(colors, spacing) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.lg,
      marginTop: spacing.lg,
      marginBottom: spacing.sm,
    },
    subtitle: {
      fontSize: 12,
      color: colors.inkSoft,
      marginTop: 2,
    },
  });
}
