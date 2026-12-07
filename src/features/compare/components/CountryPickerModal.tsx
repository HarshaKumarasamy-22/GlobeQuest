import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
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
} from '../../../theme';
import type { Country } from '../../countries/types/country';
import { getRegionLabel } from '../../countries/utils/countryMappers';

type CountryPickerModalProps = {
  visible: boolean;
  countries: Country[];
  excludedCode?: string;
  onSelect: (countryCode: string) => void;
  onClose: () => void;
};

export function CountryPickerModal({
  visible,
  countries,
  excludedCode,
  onSelect,
  onClose,
}: CountryPickerModalProps) {
  const { colors, typography } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, typography),
    [colors, typography],
  );
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return countries.filter(country => {
      if (excludedCode && country.cca3 === excludedCode) {
        return false;
      }
      if (!q) {
        return true;
      }
      return country.name.common.toLowerCase().includes(q);
    });
  }, [countries, excludedCode, query]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={typography.sectionTitle}>Select a Country</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close country selector"
              onPress={onClose}
              style={styles.closeButton}
            >
              <Feather name="x" size={20} color={colors.textPrimary} />
            </Pressable>
          </View>

          <View style={styles.searchBox}>
            <Feather name="search" size={16} color={colors.textMuted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search country name..."
              placeholderTextColor={colors.textMuted}
              autoCorrect={false}
              style={styles.searchInput}
            />
          </View>

          <FlatList
            data={filtered}
            keyExtractor={item => item.cca3}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Select ${item.name.common}`}
                onPress={() => {
                  setQuery('');
                  onSelect(item.cca3);
                }}
                style={({ pressed }) => [
                  styles.row,
                  pressed && styles.rowPressed,
                ]}
              >
                {item.flags?.png ? (
                  <Image
                    source={{ uri: item.flags.png }}
                    style={styles.flag}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.flagFallback}>
                    <Feather name="flag" size={16} color={colors.primary} />
                  </View>
                )}
                <View style={styles.rowText}>
                  <Text style={typography.cardTitle} numberOfLines={1}>
                    {item.name.common}
                  </Text>
                  <Text style={typography.helper}>{getRegionLabel(item)}</Text>
                </View>
                <Feather name="plus-circle" size={20} color={colors.primary} />
              </Pressable>
            )}
          />
        </View>
      </View>
    </Modal>
  );
}

function createStyles(colors: ThemeColors, typography: ThemeTypography) {
  return StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: 'rgba(10, 12, 28, 0.55)',
      justifyContent: 'flex-end',
    },
    sheet: {
      height: '78%',
      backgroundColor: colors.surface,
      borderTopLeftRadius: radius.xl,
      borderTopRightRadius: radius.xl,
      padding: spacing.lg,
      gap: spacing.md,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    closeButton: {
      width: minTouchTarget,
      height: minTouchTarget,
      alignItems: 'center',
      justifyContent: 'center',
    },
    searchBox: {
      minHeight: minTouchTarget,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
    },
    searchInput: {
      ...typography.body,
      flex: 1,
      color: colors.textPrimary,
    },
    row: {
      minHeight: minTouchTarget + 8,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.xs,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    rowPressed: {
      backgroundColor: colors.surfaceMuted,
    },
    flag: {
      width: 44,
      height: 30,
      borderRadius: radius.sm,
      backgroundColor: colors.surfaceMuted,
    },
    flagFallback: {
      width: 44,
      height: 30,
      borderRadius: radius.sm,
      backgroundColor: colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    rowText: {
      flex: 1,
    },
  });
}
