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

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Feather name="user-plus" size={24} color={colors.primary} />
            <Text style={typography.sectionTitle}>Create Account</Text>
          </View>
          <Text style={styles.subtitle}>
            Registration form validation and DummyJSON demo signup will be wired
            in Milestone 2.
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Login')}
          style={styles.switchLink}
        >
          <Text style={typography.meta}>
            Already have an account?{' '}
            <Text style={styles.switchLinkAccent}>Sign in</Text>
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
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.meta,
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
