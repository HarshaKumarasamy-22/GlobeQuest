import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from '@react-native-vector-icons/feather';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppSelector } from '../../../app/hooks';
import type {
  ExploreStackParamList,
  MainTabParamList,
} from '../../../app/navigation/routeTypes';
import { EmptyState } from '../../../components';
import {
  colors,
  minTouchTarget,
  radius,
  spacing,
  typography,
} from '../../../theme';

type Props = CompositeScreenProps<
  NativeStackScreenProps<ExploreStackParamList, 'ExploreList'>,
  BottomTabScreenProps<MainTabParamList>
>;

export function ExploreScreen({ navigation }: Props) {
  const user = useAppSelector(state => state.auth.user);
  const greetingName = user?.firstName || user?.username || 'Traveller';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={typography.meta}>Hello, {greetingName}</Text>
          <Text style={typography.screenTitle}>Explore Countries</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open profile"
          onPress={() => navigation.navigate('ProfileTab')}
          style={styles.profileShortcut}
        >
          <Feather name="user" size={20} color={colors.primary} />
        </Pressable>
      </View>
      <EmptyState
        iconName="compass"
        title="Country Discovery Ready"
        message="REST Countries API, search, filters, and infinite scroll will be added in Milestones 3 & 4."
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  headerText: {
    flex: 1,
  },
  profileShortcut: {
    width: minTouchTarget,
    height: minTouchTarget,
    borderRadius: radius.pill,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
