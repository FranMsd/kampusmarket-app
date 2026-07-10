import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

export default function LoginScreen() {
  const { login } = useAuth();
  const { colors, spacing, radius, typography, ticketDashedBorder } = useTheme();
  const styles = createStyles(colors, spacing, radius);

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isRegister = mode === 'register';

  function validate() {
    const nextErrors = {};

    if (isRegister && name.trim().length < 3) {
      nextErrors.name = 'Nama minimal 3 karakter.';
    }
    if (!email.trim()) {
      nextErrors.email = 'Email wajib diisi.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Format email tidak valid (contoh: nama@kampus.ac.id).';
    }
    if (!password) {
      nextErrors.password = 'Password wajib diisi.';
    } else if (password.length < MIN_PASSWORD_LENGTH) {
      nextErrors.password = `Password minimal ${MIN_PASSWORD_LENGTH} karakter.`;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;

    setSubmitting(true);
    // Simulasi proses login/daftar (tidak ada backend sungguhan).
    // Sesi berhasil akan otomatis disimpan ke AsyncStorage oleh
    // AuthContext, sehingga user tidak perlu login ulang tiap buka app.
    setTimeout(() => {
      setSubmitting(false);
      login({
        name: isRegister ? name.trim() : email.trim().split('@')[0],
        email: email.trim(),
      });
    }, 500);
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header brand ala papan nama kios */}
        <View style={styles.brandBlock}>
          <View style={styles.brandBadge}>
            <Ionicons name="storefront" size={26} color={colors.paper} />
          </View>
          <Text style={typography.brand}>KampusMarket</Text>
          <Text style={styles.tagline}>Kios jual-beli barang bekas mahasiswa</Text>
        </View>

        {/* Kartu form ala tiket masuk pasar */}
        <View style={[styles.card, ticketDashedBorder]}>
          <View style={styles.punchHoleLeft} />
          <View style={styles.punchHoleRight} />

          <View style={styles.modeSwitch}>
            <Pressable
              style={[styles.modeButton, mode === 'login' && styles.modeButtonActive]}
              onPress={() => {
                setMode('login');
                setErrors({});
              }}
            >
              <Text style={[styles.modeText, mode === 'login' && styles.modeTextActive]}>
                Masuk
              </Text>
            </Pressable>
            <Pressable
              style={[styles.modeButton, mode === 'register' && styles.modeButtonActive]}
              onPress={() => {
                setMode('register');
                setErrors({});
              }}
            >
              <Text style={[styles.modeText, mode === 'register' && styles.modeTextActive]}>
                Daftar Akun
              </Text>
            </Pressable>
          </View>

          {isRegister ? (
            <InputField
              label="Nama Lengkap"
              value={name}
              onChangeText={setName}
              placeholder="Nama Anda"
              icon="person-outline"
              error={errors.name}
            />
          ) : null}

          <InputField
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="nama@kampus.ac.id"
            icon="mail-outline"
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />

          <InputField
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Minimal 6 karakter"
            icon="lock-closed-outline"
            secureTextEntry
            autoCapitalize="none"
            error={errors.password}
          />

          <PrimaryButton
            label={isRegister ? 'Daftar & Masuk' : 'Masuk'}
            onPress={handleSubmit}
            loading={submitting}
            style={{ marginTop: spacing.xs }}
          />
        </View>

        <Text style={styles.footnote}>
          Data login disimulasikan secara lokal untuk keperluan demo —{'\n'}
          tidak dikirim ke server manapun.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function createStyles(colors, spacing, radius) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.paper,
    },
    content: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.xl,
    },
    brandBlock: {
      alignItems: 'center',
      marginBottom: spacing.lg,
    },
    brandBadge: {
      width: 56,
      height: 56,
      borderRadius: radius.lg,
      backgroundColor: colors.ink,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.sm,
      transform: [{ rotate: '-4deg' }],
    },
    tagline: {
      fontSize: 12.5,
      color: colors.inkSoft,
      marginTop: 4,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      padding: spacing.lg,
      paddingTop: spacing.xl,
    },
    punchHoleLeft: {
      position: 'absolute',
      top: -7,
      left: 24,
      width: 14,
      height: 14,
      borderRadius: 7,
      backgroundColor: colors.paper,
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.line,
    },
    punchHoleRight: {
      position: 'absolute',
      top: -7,
      right: 24,
      width: 14,
      height: 14,
      borderRadius: 7,
      backgroundColor: colors.paper,
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.line,
    },
    modeSwitch: {
      flexDirection: 'row',
      backgroundColor: colors.paperDark,
      borderRadius: radius.md,
      padding: 4,
      marginBottom: spacing.md,
    },
    modeButton: {
      flex: 1,
      paddingVertical: 9,
      borderRadius: radius.sm,
      alignItems: 'center',
    },
    modeButtonActive: {
      backgroundColor: colors.ink,
    },
    modeText: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.inkSoft,
    },
    modeTextActive: {
      color: colors.paper,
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
