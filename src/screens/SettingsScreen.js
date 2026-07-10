import React from 'react';
import { View, Text, StyleSheet, Pressable, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { useAuth } from '../context/AuthContext';
import { APP_INFO } from '../constants/appInfo';

export default function SettingsScreen({ navigation }) {
  const { colors, spacing, radius, typography, isDark, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const styles = createStyles(colors, spacing, radius);

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={8} style={styles.backButton}>
          <Ionicons name="arrow-back" size={20} color={colors.ink} />
        </Pressable>
        <Text style={typography.title}>Settings</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <View style={styles.iconWrap}>
              <Ionicons
                name={isDark ? 'moon' : 'moon-outline'}
                size={17}
                color={colors.stampBlue}
              />
            </View>
            <View>
              <Text style={styles.rowLabel}>Dark Mode</Text>
              <Text style={styles.rowSubtitle}>
                {isDark ? 'Aktif — tampilan gelap' : 'Nonaktif — tampilan terang'}
              </Text>
            </View>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.line, true: colors.stampOrange }}
            thumbColor={colors.surface}
          />
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <View style={styles.iconWrap}>
              <Ionicons name="pricetag-outline" size={16} color={colors.stampBlue} />
            </View>
            <Text style={styles.rowLabel}>Versi Aplikasi</Text>
          </View>
          <Text style={styles.versionText}>{APP_INFO.version}</Text>
        </View>

        <View style={styles.separator} />

        <Pressable
          style={styles.row}
          onPress={() => navigation.navigate('About')}
        >
          <View style={styles.rowLeft}>
            <View style={styles.iconWrap}>
              <Ionicons name="information-circle-outline" size={17} color={colors.stampBlue} />
            </View>
            <Text style={styles.rowLabel}>Tentang</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={colors.muted} />
        </Pressable>
      </View>

      <Pressable style={styles.logoutRow} onPress={logout}>
        <Ionicons name="log-out-outline" size={17} color={colors.stampRed} />
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </View>
  );
}

function createStyles(colors, spacing, radius) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.paper,
      paddingHorizontal: spacing.lg,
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
      borderWidth: 1.5,
      borderColor: colors.line,
      paddingHorizontal: spacing.md,
      marginBottom: spacing.md,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 14,
    },
    rowLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      flexShrink: 1,
    },
    iconWrap: {
      width: 32,
      height: 32,
      borderRadius: radius.sm,
      backgroundColor: colors.stampBlueSoft,
      alignItems: 'center',
      justifyContent: 'center',
    },
    rowLabel: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.ink,
    },
    rowSubtitle: {
      fontSize: 11.5,
      color: colors.muted,
      marginTop: 2,
    },
    versionText: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.inkSoft,
      fontFamily: 'monospace',
    },
    separator: {
      height: 1,
      backgroundColor: colors.line,
      opacity: 0.6,
    },
    logoutRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      marginTop: spacing.sm,
      paddingVertical: 14,
      borderRadius: radius.md,
      borderWidth: 1.5,
      borderColor: colors.stampRed,
    },
    logoutText: {
      fontSize: 14,
      fontWeight: '800',
      color: colors.stampRed,
    },
  });
}
