import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Feather from '@react-native-vector-icons/feather';

import { AppButton } from '../../../components';
import {
  minTouchTarget,
  radius,
  spacing,
  type ThemeColors,
  type ThemeTypography,
  useTheme,
} from '../../../theme';

type CountryFilterSheetProps = {
  visible: boolean;
  languages: string[];
  currencies: string[];
  selectedLanguage: string | null;
  selectedCurrency: string | null;
  onSelectLanguage: (language: string | null) => void;
  onSelectCurrency: (currency: string | null) => void;
  onClearAll: () => void;
  onClose: () => void;
};

export function CountryFilterSheet({
  visible,
  languages,
  currencies,
  selectedLanguage,
  selectedCurrency,
  onSelectLanguage,
  onSelectCurrency,
  onClearAll,
  onClose,
}: CountryFilterSheetProps) {
  const { colors, typography } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, typography),
    [colors, typography],
  );
  const [optionQuery, setOptionQuery] = useState('');

  const filteredLanguages = useMemo(() => {
    const q = optionQuery.trim().toLowerCase();
    const list = q
      ? languages.filter(lang => lang.toLowerCase().includes(q))
      : languages;
    return list.slice(0, 30);
  }, [languages, optionQuery]);

  const filteredCurrencies = useMemo(() => {
    const q = optionQuery.trim().toLowerCase();
    const list = q
      ? currencies.filter(curr => curr.toLowerCase().includes(q))
      : currencies;
    return list.slice(0, 30);
  }, [currencies, optionQuery]);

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
            <Text style={typography.sectionTitle}>Language & Currency</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close filters"
              onPress={onClose}
              style={styles.closeButton}
            >
              <Feather name="x" size={20} color={colors.textPrimary} />
            </Pressable>
          </View>

          <View style={styles.searchBox}>
            <Feather name="search" size={16} color={colors.textMuted} />
            <TextInput
              value={optionQuery}
              onChangeText={setOptionQuery}
              placeholder="Search language or currency..."
              placeholderTextColor={colors.textMuted}
              style={styles.searchInput}
            />
          </View>

          <ScrollView
            style={styles.scrollArea}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.groupTitle}>Language</Text>
            <View style={styles.chipWrap}>
              <Pressable
                accessibilityRole="button"
                onPress={() => onSelectLanguage(null)}
                style={[
                  styles.chip,
                  selectedLanguage === null && styles.chipActive,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    selectedLanguage === null && styles.chipTextActive,
                  ]}
                >
                  Any
                </Text>
              </Pressable>
              {filteredLanguages.map(lang => {
                const active = selectedLanguage === lang;
                return (
                  <Pressable
                    key={lang}
                    accessibilityRole="button"
                    onPress={() => onSelectLanguage(active ? null : lang)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text
                      style={[styles.chipText, active && styles.chipTextActive]}
                    >
                      {lang}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.groupTitle}>Currency</Text>
            <View style={styles.chipWrap}>
              <Pressable
                accessibilityRole="button"
                onPress={() => onSelectCurrency(null)}
                style={[
                  styles.chip,
                  selectedCurrency === null && styles.chipActive,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    selectedCurrency === null && styles.chipTextActive,
                  ]}
                >
                  Any
                </Text>
              </Pressable>
              {filteredCurrencies.map(curr => {
                const active = selectedCurrency === curr;
                return (
                  <Pressable
                    key={curr}
                    accessibilityRole="button"
                    onPress={() => onSelectCurrency(active ? null : curr)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text
                      style={[styles.chipText, active && styles.chipTextActive]}
                    >
                      {curr}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <AppButton
              title="Clear"
              variant="outline"
              onPress={() => {
                setOptionQuery('');
                onClearAll();
              }}
              style={styles.footerButton}
            />
            <AppButton
              title="Apply"
              onPress={onClose}
              style={styles.footerButton}
            />
          </View>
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
      maxHeight: '82%',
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
    scrollArea: {
      flexGrow: 0,
    },
    groupTitle: {
      ...typography.cardTitle,
      marginBottom: spacing.sm,
      marginTop: spacing.sm,
    },
    chipWrap: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
      marginBottom: spacing.md,
    },
    chip: {
      minHeight: minTouchTarget,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.background,
      justifyContent: 'center',
    },
    chipActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    chipText: {
      ...typography.meta,
      color: colors.textPrimary,
    },
    chipTextActive: {
      color: colors.white,
      fontWeight: '600',
    },
    footer: {
      flexDirection: 'row',
      gap: spacing.md,
      paddingTop: spacing.sm,
    },
    footerButton: {
      flex: 1,
    },
  });
}
