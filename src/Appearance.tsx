import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from './ThemeContext';
import type { RootStack } from './navigationTypes';

type Props = NativeStackScreenProps<RootStack, 'Appearance'>;

export function Appearance({ navigation }: Props) {
  const { mode, setMode, colors, storageError } = useTheme();
  const isDark = mode === 'dark';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text
          accessibilityRole="header"
          style={[styles.title, { color: colors.text }]}
        >
          Appearance
        </Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>
          Personalize your workspace.
        </Text>

        <Text style={[styles.sectionLabel, { color: colors.muted }]}>THEME</Text>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.settingRow}>
            <View style={styles.settingCopy}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Dark mode</Text>
              <Text style={[styles.description, { color: colors.muted }]}>
                Switch the app appearance.
              </Text>
              <Text style={[styles.currentMode, { color: colors.accent }]}>
                Current: {isDark ? 'Dark' : 'Light'}
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={(enabled) => setMode(enabled ? 'dark' : 'light')}
              accessibilityRole="switch"
              accessibilityLabel="Dark mode"
              accessibilityHint="Changes the appearance of the app"
              accessibilityState={{ checked: isDark }}
              trackColor={{ false: colors.track, true: colors.accent }}
              thumbColor="#FFFFFF"
              ios_backgroundColor={colors.track}
              style={styles.switch}
            />
          </View>
        </View>

        <Text style={[styles.sectionLabel, styles.previewLabel, { color: colors.muted }]}>
          PREVIEW
        </Text>
        <View style={[styles.card, styles.previewCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Your workspace</Text>
          <Text style={[styles.description, { color: colors.muted }]}>
            A calmer way to stay organized.
          </Text>
          <View style={[styles.previewStrip, { backgroundColor: colors.background, borderColor: colors.border }]}>
            <Text style={[styles.previewText, { color: colors.text }]}>
              Theme applies across the app.
            </Text>
          </View>
        </View>

        <Text style={[styles.helper, { color: colors.muted }]}>
          Your preference is saved on this device.
        </Text>
        {storageError ? (
          <Text accessibilityRole="alert" style={[styles.error, { color: colors.accent }]}>
            {storageError}
          </Text>
        ) : null}

        <View style={[styles.bottomNav, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text
            accessibilityRole="button"
            onPress={() => navigation.navigate('Home')}
            style={[styles.navItem, { color: colors.muted }]}
          >
            Home
          </Text>
          <Text style={[styles.navItem, styles.activeNav, { color: colors.accent }]}>
            Appearance
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 22, paddingBottom: 18 },
  title: { fontSize: 30, lineHeight: 36, fontWeight: '700' },
  subtitle: { fontSize: 15, lineHeight: 22, marginTop: 2 },
  sectionLabel: { fontSize: 12, lineHeight: 16, fontWeight: '700', letterSpacing: 0.5, marginTop: 26, marginBottom: 10 },
  card: { borderWidth: 1, borderRadius: 18, padding: 16 },
  settingRow: { minHeight: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  settingCopy: { flex: 1, flexShrink: 1 },
  cardTitle: { fontSize: 17, lineHeight: 23, fontWeight: '700' },
  description: { fontSize: 13, lineHeight: 19, marginTop: 2 },
  currentMode: { fontSize: 12, lineHeight: 17, fontWeight: '700', marginTop: 7 },
  switch: { minWidth: 48, minHeight: 44 },
  previewLabel: { marginTop: 28 },
  previewCard: { paddingBottom: 16 },
  previewStrip: { borderWidth: 1, borderRadius: 10, padding: 12, marginTop: 16, minHeight: 44, justifyContent: 'center' },
  previewText: { fontSize: 12, lineHeight: 17 },
  helper: { fontSize: 12, lineHeight: 18, marginTop: 18 },
  error: { fontSize: 12, lineHeight: 18, marginTop: 8 },
  bottomNav: { marginTop: 'auto', minHeight: 54, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  navItem: { fontSize: 13, lineHeight: 20 },
  activeNav: { fontWeight: '700' },
});
