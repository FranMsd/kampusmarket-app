import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { useFadeScale } from '../hooks/useFadeScale';
import { APP_INFO } from '../constants/appInfo';

/**
 * Splash Screen — logo + nama aplikasi dengan animasi fade+scale
 * sederhana. Ditampilkan sebentar (dikendalikan dari RootNavigator)
 * sebelum otomatis masuk ke Login/Home tergantung status sesi.
 */
export default function SplashScreen() {
  const { colors, spacing, radius } = useTheme();
  const logoAnim = useFadeScale({ duration: 550 });
  const textAnim = useFadeScale({ duration: 500, delay: 220 });

  const styles = createStyles(colors, spacing, radius);

  return (
    <View style={styles.screen}>
      <Animated.View style={[styles.logoBadge, logoAnim.style]}>
        <Ionicons name="storefront" size={44} color={colors.paper} />
      </Animated.View>

      <Animated.View style={textAnim.style}>
        <Text style={styles.appName}>{APP_INFO.name}</Text>
        <Text style={styles.tagline}>{APP_INFO.tagline}</Text>
      </Animated.View>
    </View>
  );
}

function createStyles(colors, spacing, radius) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.paper,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoBadge: {
      width: 92,
      height: 92,
      borderRadius: radius.xl,
      backgroundColor: colors.ink,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.lg,
      transform: [{ rotate: '-4deg' }],
    },
    appName: {
      fontSize: 26,
      fontWeight: '900',
      color: colors.ink,
      letterSpacing: 0.5,
      textAlign: 'center',
    },
    tagline: {
      fontSize: 13,
      color: colors.inkSoft,
      marginTop: 6,
      textAlign: 'center',
    },
  });
}
