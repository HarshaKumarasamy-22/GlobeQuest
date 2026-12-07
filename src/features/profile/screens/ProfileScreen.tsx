import React, { useMemo } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import Feather from '@react-native-vector-icons/feather';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { AppButton } from '../../../components';
import {
  minTouchTarget,
  radius,
  spacing,
  type ThemeColors,
  type ThemeTypography,
  useTheme,
} from '../../../theme';
import { logoutAuthSession } from '../../auth/authSlice';

export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const { colors, typography, isDark, toggleTheme } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, typography),
    [colors, typography],
  );

  const { user, isLoggingOut } = useAppSelector(state => state.auth);
  const savedCount = useAppSelector(state => state.favourites.items.length);
  const comparedCount = useAppSelector(
    state => state.compare.selectedCodes.length,
  );

  const fullName = user
    ? `${user.firstName} ${user.lastName}`.trim()
    : 'Traveller';
  const initials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    : 'GQ';

  const handleLogout = () => {
    dispatch(logoutAuthSession());
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={typography.screenTitle}>Profile</Text>

        <View style={styles.profileCard}>
          <View style={styles.avatarRow}>
            {user?.image ? (
              <Image source={{ uri: user.image }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatarFallback}>
                <Text style={styles.avatarInitials}>{initials}</Text>
              </View>
            )}
            <View style={styles.userInfo}>
              <Text style={typography.sectionTitle}>{fullName}</Text>
              <Text style={typography.meta}>
                {user ? `@${user.username}` : '@guest'}
              </Text>
              {user?.email ? (
                <Text style={styles.emailText}>{user.email}</Text>
              ) : null}
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Feather name="heart" size={18} color={colors.primary} />
              <Text style={styles.statValue}>{savedCount}</Text>
              <Text style={typography.helper}>Saved Countries</Text>
            </View>
            <View style={styles.statBox}>
              <Feather name="columns" size={18} color={colors.primary} />
              <Text style={styles.statValue}>{comparedCount}/2</Text>
              <Text style={typography.helper}>In Compare</Text>
            </View>
          </View>

          <View style={styles.preferenceRow}>
            <View style={styles.preferenceLabelGroup}>
              <Feather
                name={isDark ? 'moon' : 'sun'}
                size={18}
                color={colors.primary}
              />
              <View style={styles.preferenceTextGroup}>
                <Text style={typography.cardTitle}>Dark Mode</Text>
                <Text style={typography.helper}>
                  Remembered across app restarts
                </Text>
              </View>
            </View>
            <Switch
              accessibilityLabel="Toggle dark mode"
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>

          <View style={styles.securityBadge}>
            <Feather name="lock" size={16} color={colors.success} />
            <Text style={styles.securityText}>
              Auth token is secured in native Keychain / Keystore. Favourites
              and theme preferences persist in AsyncStorage.
            </Text>
          </View>
        </View>

        <AppButton
          title="Log Out"
          iconName="log-out"
          variant="danger"
          loading={isLoggingOut}
          onPress={handleLogout}
          style={styles.logoutButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(colors: ThemeColors, typography: ThemeTypography) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: spacing.lg,
      gap: spacing.lg,
    },
    profileCard: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      padding: spacing.lg,
      borderWidth: 1,
      borderColor: colors.border,
      gap: spacing.lg,
    },
    avatarRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    avatarImage: {
      width: 64,
      height: 64,
      borderRadius: radius.pill,
      backgroundColor: colors.surfaceMuted,
    },
    avatarFallback: {
      width: 64,
      height: 64,
      borderRadius: radius.pill,
      backgroundColor: colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarInitials: {
      ...typography.sectionTitle,
      color: colors.primary,
    },
    userInfo: {
      flex: 1,
    },
    emailText: {
      ...typography.helper,
      marginTop: spacing.xs,
    },
    statsRow: {
      flexDirection: 'row',
      gap: spacing.md,
    },
    statBox: {
      flex: 1,
      backgroundColor: colors.background,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.md,
      alignItems: 'center',
      gap: spacing.xs,
    },
    statValue: {
      ...typography.sectionTitle,
      color: colors.textPrimary,
    },
    preferenceRow: {
      minHeight: minTouchTarget,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.background,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      gap: spacing.md,
    },
    preferenceLabelGroup: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    preferenceTextGroup: {
      flex: 1,
    },
    securityBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      backgroundColor: colors.surfaceMuted,
      borderRadius: radius.md,
      padding: spacing.md,
    },
    securityText: {
      ...typography.helper,
      color: colors.textPrimary,
      flex: 1,
    },
    logoutButton: {
      marginTop: spacing.sm,
    },
  });
}
