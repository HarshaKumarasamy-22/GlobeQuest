import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from '@react-native-vector-icons/feather';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AuthStackParamList } from '../../../app/navigation/routeTypes';
import {
  colors,
  minTouchTarget,
  radius,
  spacing,
  typography,
} from '../../../theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.brandHeader}>
          <View style={styles.logoBadge}>
            <Feather name="compass" size={32} color={colors.white} />
          </View>
          <Text style={typography.screenTitle}>GlobeQuest</Text>
          <Text style={styles.tagline}>Explore. Plan. Discover.</Text>
        </View>

        <View style={styles.card}>
          <Text style={typography.sectionTitle}>Welcome Back</Text>
          <Text style={styles.subtitle}>
            Sign in with your GlobeQuest credentials to browse countries, save
            favourites, and compare destinations.
          </Text>
          <View style={styles.infoBox}>
            <Feather name="shield" size={18} color={colors.primary} />
            <Text style={styles.infoText}>
              DummyJSON authentication & Keychain session storage will be wired
              in Milestone 2.
            </Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Register')}
          style={styles.switchLink}
        >
          <Text style={typography.meta}>
            Don&apos;t have an account?{' '}
            <Text style={styles.switchLinkAccent}>Create account</Text>
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoBadge: {
    width: 68,
    height: 68,
    borderRadius: radius.xl,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  tagline: {
    ...typography.meta,
    marginTop: spacing.xs,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  subtitle: {
    ...typography.meta,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  infoText: {
    ...typography.helper,
    color: colors.textPrimary,
    flex: 1,
  },
  switchLink: {
    minHeight: minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  switchLinkAccent: {
    color: colors.primary,
    fontWeight: '700',
  },
});
