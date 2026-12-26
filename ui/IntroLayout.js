import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { colors } from './theme';

export function IntroLayout({ motif, back, skip, children }) {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.header}>
          {back && (
            <Pressable accessibilityRole="button" accessibilityLabel="Go back" style={styles.control} onPress={back}>
              <Text style={styles.link}>Back</Text>
            </Pressable>
          )}
          {skip && (
            <Pressable accessibilityRole="button" style={[styles.control, styles.skipControl]} onPress={skip}>
              <Text style={styles.link}>Skip</Text>
            </Pressable>
          )}
        </View>
        <View style={styles.corner} pointerEvents="none" aria-hidden>
          <View style={styles.echo}><Pattern motif={motif} /></View>
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

function Pattern({ motif }) {
  switch (motif) {
    case 'orbit':
      return (
        <View style={styles.ring}>
          <View style={styles.inner} />
          <View style={[styles.point, { bottom: 24, left: 30 }]} />
        </View>
      );
    case 'turns':
      return (
        <>
          {[0, 1, 2].map(i => (
            <View key={i} style={[styles.bend, { right: -i * 24, bottom: 8 + i * 18 }]} />
          ))}
          <View style={[styles.point, { bottom: 20, right: 103 }]} />
        </>
      );
    case 'layers':
      return (
        <View style={styles.layers}>
          {[128, 94, 60].map(size => (
            <View key={size} style={[styles.layer, { width: size, height: size }]} />
          ))}
          <View style={styles.point} />
        </View>
      );
    case 'overlap':
      return (
        <>
          <View style={[styles.circle, { right: 0 }]} />
          <View style={[styles.circle, { right: 86 }]} />
          <View style={[styles.point, { right: 112, top: 73 }]} />
        </>
      );
  }
}

export function IntroHeading({ motif, label, title, accent, description }) {
  return (
    <View style={styles.hero}>
      <View style={styles.motif} pointerEvents="none" aria-hidden>
        <Pattern motif={motif} />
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
  corner: { position: 'absolute', top: 68, left: 0, width: 132, height: 64, overflow: 'hidden' },
  echo: { position: 'absolute', width: 220, height: 106, left: -44, top: -21, overflow: 'hidden', transform: [{ rotate: '180deg' }, { scale: 0.6 }] },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48 },
  control: { minHeight: 48, minWidth: 44, justifyContent: 'center' },
  skipControl: { marginLeft: 'auto', alignItems: 'flex-end' },
  link: { color: colors.blueInk, fontSize: 16, fontWeight: '600' },
  hero: { gap: 18 },
  motif: { height: 106, overflow: 'hidden', justifyContent: 'center' },
  ring: { position: 'absolute', right: -42, top: -112, width: 214, height: 214, borderRadius: 107, borderColor: colors.blueLine, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  inner: { width: 144, height: 144, borderRadius: 72, borderWidth: 1, borderColor: colors.blueLine },
  point: { position: 'absolute', width: 13, height: 13, borderRadius: 7, backgroundColor: colors.blue },
  bend: { position: 'absolute', width: 196, height: 134, borderBottomLeftRadius: 52, borderLeftWidth: 1, borderBottomWidth: 1, borderColor: colors.blueLine },
  layers: { position: 'absolute', right: 14, top: -57, width: 170, height: 170, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '45deg' }] },
  layer: { position: 'absolute', borderRadius: 22, borderColor: colors.blueLine, borderWidth: 1 },
  circle: { position: 'absolute', width: 152, height: 152, top: -59, borderRadius: 76, borderWidth: 1, borderColor: colors.blueLine },
  label: { color: colors.blueInk, fontWeight: '700', fontSize: 11, letterSpacing: 1.7 },
  title: { color: colors.navy, fontSize: 42, lineHeight: 48, letterSpacing: -1.6, fontWeight: '800' },
  accent: { color: colors.blueInk },
  description: { color: colors.muted, fontSize: 17, lineHeight: 26, maxWidth: 345 },
});
