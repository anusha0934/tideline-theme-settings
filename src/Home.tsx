import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from './ThemeContext';
import type { RootStack } from './navigationTypes';

export function Home({ navigation }: NativeStackScreenProps<RootStack, 'Home'>) {
  const { colors } = useTheme();
  return (
    <View style={[styles.page, { backgroundColor: colors.background }]}>
      <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Your workspace</Text>
      <Text style={{ color: colors.muted }}>A calmer way to stay organized.</Text>
      <Button title="Appearance" onPress={() => navigation.navigate('Appearance')} color={colors.accent} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, gap: 20 },
  title: { fontSize: 28, fontWeight: '700' },
});
