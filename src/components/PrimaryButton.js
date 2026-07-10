import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { useTheme } from '../hooks/useTheme';

/**
 * Tombol reusable — dipakai di Login, Detail Produk, dan halaman lain.
 * variant: 'primary' | 'outline' | 'ghost'
 */
export default function PrimaryButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  icon = null,
  style,
}) {
  const { colors, radius, spacing } = useTheme();
  const isOutline = variant === 'outline';
  const isGhost = variant === 'ghost';
  const styles = createStyles(colors, radius, spacing);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        isOutline && styles.outline,
        isGhost && styles.ghost,
        !isOutline && !isGhost && styles.primary,
        (disabled || loading) && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator
            size="small"
            color={isOutline || isGhost ? colors.stampOrange : colors.surface}
          />
        ) : (
          <>
            {icon}
            {label ? (
              <Text
                style={[styles.label, (isOutline || isGhost) && styles.labelDark]}
              >
                {label}
              </Text>
            ) : null}
          </>
        )}
      </View>
    </Pressable>
  );
}

function createStyles(colors, radius, spacing) {
  return StyleSheet.create({
    base: {
      borderRadius: radius.md,
      paddingVertical: 13,
      paddingHorizontal: spacing.lg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    primary: {
      backgroundColor: colors.stampOrange,
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: colors.stampOrange,
    },
    ghost: {
      backgroundColor: 'transparent',
    },
    disabled: {
      opacity: 0.5,
    },
    pressed: {
      transform: [{ scale: 0.98 }],
      opacity: 0.9,
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    label: {
      fontSize: 15,
      fontWeight: '800',
      color: colors.surface,
      letterSpacing: 0.3,
    },
    labelDark: {
      color: colors.stampOrange,
    },
  });
}
