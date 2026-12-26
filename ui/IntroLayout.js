import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Wordmark } from './AuthLayout';
import Icon from './Icon';
import { colors } from './theme';

export function IntroLayout({ back, skip, children }) {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.header}>
          {back && (
            <Pressable accessibilityRole="button" accessibilityLabel="Go back" style={styles.control} onPress={back}>
              <Icon name="back" />
            </Pressable>
          )}
          <Wordmark />
          {skip && (
            <Pressable accessibilityRole="button" style={[styles.control, styles.skipControl]} onPress={skip}>
              <Text style={styles.skip}>Skip</Text>
            </Pressable>
          )}
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function IntroHeading({ icon, label, title, accent, description }) {
  return (
    <View style={styles.hero}>
      <View style={styles.motif} pointerEvents="none" aria-hidden>
        <View style={styles.ring}>
          <View style={styles.inner} />
          <View style={styles.point} />
        </View>
        <View style={styles.icon}><Icon name={icon} color={colors.blueInk} size={30} /></View>
      </View>
      {label && <Text style={styles.label}>{label}</Text>}
      <Text accessibilityRole="header" style={styles.title}>
        {title}{'\n'}<Text style={styles.accent}>{accent}</Text>
      </Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  page: { flexGrow: 1, width: '100%', maxWidth: 520, alignSelf: 'center', paddingHorizontal: 24, paddingTop: 12, paddingBottom: 24, gap: 24 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48 },
  control: { minHeight: 48, minWidth: 44, justifyContent: 'center' },
  skipControl: { marginLeft: 'auto' },
  skip: { color: colors.blueInk, fontSize: 16, fontWeight: '600', textAlign: 'right' },
  hero: { gap: 18 },
  motif: { height: 106, overflow: 'hidden', justifyContent: 'center' },
  ring: { position: 'absolute', right: -42, top: -112, width: 214, height: 214, borderRadius: 107, borderColor: colors.blueLine, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  inner: { width: 144, height: 144, borderRadius: 72, borderWidth: 1, borderColor: colors.blueLine },
  point: { position: 'absolute', bottom: 24, left: 30, width: 13, height: 13, borderRadius: 7, backgroundColor: colors.blue },
  icon: { width: 60, height: 60, borderRadius: 20, backgroundColor: colors.blueTint, alignItems: 'center', justifyContent: 'center' },
  label: { color: colors.blueInk, fontWeight: '700', fontSize: 11, letterSpacing: 1.7 },
  title: { color: colors.navy, fontSize: 42, lineHeight: 48, letterSpacing: -1.6, fontWeight: '800' },
  accent: { color: colors.blueInk },
  description: { color: colors.muted, fontSize: 17, lineHeight: 26, maxWidth: 345 },
});
