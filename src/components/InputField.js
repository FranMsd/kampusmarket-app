import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';

/**
 * Kolom input reusable — dipakai berulang di form Login & Daftar Akun.
 * Menampilkan label, pesan error inline, dan opsi ikon mata untuk password.
 */
export default function InputField({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  icon,
}) {
  const { colors, radius, spacing, typography } = useTheme();
  const [isSecure, setIsSecure] = useState(secureTextEntry);
  const [focused, setFocused] = useState(false);
  const styles = createStyles(colors, radius, spacing);

  return (
    <View style={styles.container}>
      <Text style={typography.label}>{label}</Text>
      <View
        style={[
          styles.inputRow,
          focused && styles.inputRowFocused,
          error && styles.inputRowError,
        ]}
      >
        {icon ? (
          <Ionicons
            name={icon}
            size={17}
            color={error ? colors.stampRed : colors.inkSoft}
            style={{ marginRight: 8 }}
          />
        ) : null}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.muted}
          secureTextEntry={isSecure}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={styles.input}
        />
        {secureTextEntry ? (
          <Pressable onPress={() => setIsSecure((prev) => !prev)} hitSlop={8}>
            <Ionicons
              name={isSecure ? 'eye-outline' : 'eye-off-outline'}
              size={18}
              color={colors.inkSoft}
            />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

function createStyles(colors, radius, spacing) {
  return StyleSheet.create({
    container: {
      marginBottom: spacing.md,
    },
    inputRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderRadius: radius.md,
      borderWidth: 1.5,
      borderColor: colors.line,
      paddingHorizontal: 14,
      paddingVertical: 11,
      marginTop: 6,
    },
    inputRowFocused: {
      borderColor: colors.stampOrange,
    },
    inputRowError: {
      borderColor: colors.stampRed,
    },
    input: {
      flex: 1,
      fontSize: 15,
      color: colors.ink,
      padding: 0,
    },
    errorText: {
      marginTop: 4,
      fontSize: 12,
      fontWeight: '600',
      color: colors.stampRed,
    },
  });
}
