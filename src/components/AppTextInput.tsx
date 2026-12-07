import React, { useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import Feather from '@react-native-vector-icons/feather';

import {
  minTouchTarget,
  radius,
  spacing,
  type ThemeColors,
  type ThemeTypography,
  useTheme,
} from '../theme';

type AppTextInputProps = TextInputProps & {
  label: string;
  error?: string;
  isPassword?: boolean;
};

export function AppTextInput({
  label,
  error,
  isPassword = false,
  style,
  ...rest
}: AppTextInputProps) {
  const { colors, typography } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, typography),
    [colors, typography],
  );
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.inputWrapper,
          error ? styles.inputWrapperError : undefined,
        ]}
      >
        <TextInput
          placeholderTextColor={colors.textMuted}
          secureTextEntry={isPassword && !isPasswordVisible}
          style={[styles.input, style]}
          {...rest}
        />
        {isPassword ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isPasswordVisible ? 'Hide password' : 'Show password'
            }
            onPress={() => setIsPasswordVisible(prev => !prev)}
            style={styles.toggleButton}
          >
            <Feather
              name={isPasswordVisible ? 'eye-off' : 'eye'}
              size={18}
              color={colors.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

function createStyles(colors: ThemeColors, typography: ThemeTypography) {
  return StyleSheet.create({
    container: {
      marginBottom: spacing.md,
    },
    label: {
      ...typography.meta,
      color: colors.textPrimary,
      marginBottom: spacing.xs,
    },
    inputWrapper: {
      minHeight: minTouchTarget,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.md,
      flexDirection: 'row',
      alignItems: 'center',
      paddingLeft: spacing.md,
    },
    inputWrapperError: {
      borderColor: colors.danger,
    },
    input: {
      ...typography.body,
      flex: 1,
      paddingVertical: spacing.sm,
      paddingRight: spacing.md,
      color: colors.textPrimary,
    },
    toggleButton: {
      width: minTouchTarget,
      height: minTouchTarget,
      alignItems: 'center',
      justifyContent: 'center',
    },
    errorText: {
      ...typography.helper,
      color: colors.danger,
      marginTop: spacing.xs,
    },
  });
}
