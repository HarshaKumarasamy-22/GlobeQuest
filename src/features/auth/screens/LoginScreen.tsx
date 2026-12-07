import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from '@react-native-vector-icons/feather';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppDispatch } from '../../../app/hooks';
import type { AuthStackParamList } from '../../../app/navigation/routeTypes';
import { AppButton, AppTextInput } from '../../../components';
import {
  minTouchTarget,
  radius,
  spacing,
  type ThemeColors,
  type ThemeTypography,
  useTheme,
} from '../../../theme';
import { LoginFormValues, loginSchema } from '../../../utils/validation';
import { useLoginMutation } from '../api/authApi';
import { setAuthenticatedUser } from '../authSlice';
import { saveAuthSession } from '../authStorage';
import type { AuthUser } from '../types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

function extractErrorMessage(error: unknown): string {
  if (
    typeof error === 'object' &&
    error !== null &&
    'data' in error &&
    typeof error.data === 'object' &&
    error.data !== null &&
    'message' in error.data &&
    typeof error.data.message === 'string'
  ) {
    return error.data.message;
  }
  return 'Unable to sign in right now. Please check your credentials and connection.';
}

export function LoginScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { colors, typography } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, typography),
    [colors, typography],
  );
  const [login, { isLoading }] = useLoginMutation();
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const handleFillDemo = () => {
    setApiError(null);
    setValue('identifier', 'emilys', { shouldValidate: true });
    setValue('password', 'emilyspass', { shouldValidate: true });
  };

  const onSubmit = async (values: LoginFormValues) => {
    setApiError(null);
    try {
      const response = await login({
        username: values.identifier.trim(),
        password: values.password,
      }).unwrap();

      const token = response.accessToken ?? response.token;
      if (!token) {
        setApiError('Authentication succeeded without a valid session token.');
        return;
      }

      const user: AuthUser = {
        id: response.id,
        username: response.username,
        firstName: response.firstName,
        lastName: response.lastName,
        email: response.email,
        image: response.image,
      };

      await saveAuthSession(token, user);
      dispatch(setAuthenticatedUser(user));
    } catch (error) {
      setApiError(extractErrorMessage(error));
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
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
              Sign in to continue exploring countries and your travel shortlist.
            </Text>

            {apiError ? (
              <View style={styles.errorBanner} accessibilityRole="alert">
                <Feather name="alert-circle" size={18} color={colors.danger} />
                <Text style={styles.errorBannerText}>{apiError}</Text>
              </View>
            ) : null}

            <Controller
              control={control}
              name="identifier"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppTextInput
                  label="Username or Email"
                  placeholder="Enter username (e.g. emilys)"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={value}
                  onBlur={onBlur}
                  onChangeText={text => {
                    if (apiError) {
                      setApiError(null);
                    }
                    onChange(text);
                  }}
                  error={errors.identifier?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppTextInput
                  label="Password"
                  placeholder="Enter your password"
                  isPassword
                  autoCapitalize="none"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={text => {
                    if (apiError) {
                      setApiError(null);
                    }
                    onChange(text);
                  }}
                  error={errors.password?.message}
                />
              )}
            />

            <AppButton
              title="Sign In"
              iconName="log-in"
              loading={isLoading}
              onPress={handleSubmit(onSubmit)}
              style={styles.submitButton}
            />

            <View style={styles.demoRow}>
              <Text style={styles.demoText}>
                DummyJSON demo: emilys / emilyspass
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Fill demo user credentials"
                onPress={handleFillDemo}
                style={styles.demoFillButton}
              >
                <Text style={styles.demoFillText}>Use demo</Text>
              </Pressable>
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function createStyles(colors: ThemeColors, typography: ThemeTypography) {
  return StyleSheet.create({
    flex: {
      flex: 1,
    },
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
    errorBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      backgroundColor: colors.dangerLight,
      borderRadius: radius.md,
      padding: spacing.md,
      marginBottom: spacing.md,
    },
    errorBannerText: {
      ...typography.helper,
      color: colors.danger,
      flex: 1,
    },
    submitButton: {
      marginTop: spacing.sm,
    },
    demoRow: {
      marginTop: spacing.md,
      paddingTop: spacing.md,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.sm,
    },
    demoText: {
      ...typography.helper,
      flex: 1,
    },
    demoFillButton: {
      minHeight: minTouchTarget,
      justifyContent: 'center',
      paddingHorizontal: spacing.sm,
    },
    demoFillText: {
      ...typography.helper,
      color: colors.primary,
      fontWeight: '700',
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
}
