import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Icon from '../ui/Icon';
import { colors } from '../ui/theme';
import { driverTabs, riderTabs } from '../navigation/routes';

export const blue = '#0865D9';
export const green = '#08765C';
export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: 'white' },
  page: { maxWidth: 540, width: '100%', alignSelf: 'center', paddingHorizontal: 20, paddingBottom: 24 },
  header: { minHeight: 160, paddingTop: 82, paddingBottom: 20, justifyContent: 'flex-end' },
  shape: {
    position: 'absolute',
    width: 156,
    height: 132,
    right: -36,
    top: -35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: { position: 'absolute', borderWidth: 1, borderColor: '#BCE3FC', borderRadius: 90 },
  kicker: {
    fontSize: 10,
    letterSpacing: 1.6,
    color: colors.blueInk,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 9,
  },
  title: { fontSize: 35, fontWeight: '800', letterSpacing: -1.5, color: colors.navy },
  h: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  heading: { color: colors.navy, fontWeight: '800', fontSize: 18, letterSpacing: -0.5, flexShrink: 1 },
  big: { fontSize: 24, color: colors.navy, fontWeight: '800', letterSpacing: -0.9 },
  label: { fontSize: 15, color: colors.navy, fontWeight: '700' },
  sub: { color: colors.muted, fontSize: 13, lineHeight: 18, marginTop: 4 },
  link: { color: colors.blueInk, fontSize: 13, fontWeight: '700' },
  card: {
    borderRadius: 20,
    backgroundColor: 'white',
    borderColor: colors.line,
    borderWidth: 1,
    padding: 16,
    marginVertical: 8,
  },
  dark: { backgroundColor: '#0D2F5E', borderWidth: 0 },
  white: { color: 'white' },
  light: { color: '#C5E3FF' },
  sheet: {
    marginTop: -24,
    marginHorizontal: 8,
    backgroundColor: 'white',
    borderRadius: 19,
    padding: 14,
    borderColor: '#ebeff6',
    borderWidth: 1,
    shadowColor: colors.navy,
    shadowOpacity: 0.13,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: '#EBF4FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  action: {
    minHeight: 50,
    borderRadius: 15,
    flexDirection: 'row',
    gap: 9,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: blue,
  },
  pill: {
    borderRadius: 20,
    backgroundColor: '#EFF5FB',
    paddingHorizontal: 11,
    paddingVertical: 7,
    overflow: 'hidden',
    fontSize: 12,
    fontWeight: '700',
    color: colors.navy,
  },
  choice: {
    flex: 1,
    alignItems: 'center',
    gap: 7,
    paddingVertical: 12,
    paddingHorizontal: 3,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
  },
  line: {
    minHeight: 62,
    paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  flex: { flex: 1 },
  gap: { marginTop: 14 },
  row: { flexDirection: 'row', gap: 10 },
  tile: { flex: 1, padding: 12, gap: 6, backgroundColor: '#EFF6FD', borderRadius: 16 },
});
function Motif({ index, small }) {
  const radius = [90, 0, 22, 90, 90][index];
  return (
    <View
      pointerEvents="none"
      aria-hidden
      style={[s.shape, small && { left: -51, top: -48, transform: [{ rotate: '180deg' }, { scale: 0.55 }] }]}
    >
      {[0, 19].map((v, i) => (
        <View
          key={v}
          style={[
            s.ring,
            { inset: v, borderRadius: radius },
            index === 1 && { borderBottomLeftRadius: 52 },
            index === 2 && { transform: [{ rotate: '45deg' }] },
            index === 3 && i === 1 && { inset: 0, transform: [{ translateX: -48 }] },
            index === 4 && { transform: [{ rotate: '-28deg' }, { scaleY: 0.62 }] },
          ]}
        />
      ))}
      <View
        style={{
          position: 'absolute',
          bottom: 15,
          left: 17,
          width: 10,
          height: 10,
          borderRadius: 5,
          backgroundColor: colors.blue,
        }}
      />
    </View>
  );
}
export function Page({ driver = false, index, title, accent, children }) {
  const label = (driver ? driverTabs : riderTabs)[index][1];
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={s.screen}>
      <StatusBar style="dark" />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.page}>
        <View style={s.header}>
          <Motif index={index} />
          <Motif index={index} small />
          <Text style={s.kicker}>
            {driver ? 'Driver' : 'Rider'} / {label}
          </Text>
          <Text accessibilityRole="header" style={s.title}>
            {title}
            {accent && <Text style={{ color: colors.blueInk }}> {accent}</Text>}
          </Text>
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
export function Tap({ style, ...props }) {
  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      style={({ pressed }) => [style, pressed && { opacity: 0.65 }]}
    />
  );
}
export function Button({ title, icon, onPress, style }) {
  return (
    <Tap style={[s.action, style]} onPress={onPress}>
      {icon && <Icon name={icon} color="white" size={20} />}
      <Text style={[s.label, s.white, { flexShrink: 1 }]}>{title}</Text>
    </Tap>
  );
}
export function Section({ title, action, onPress }) {
  return (
    <View style={[s.h, { minHeight: 45, marginTop: 9 }]}>
      <Text style={s.heading}>{title}</Text>
      {action && (
        <Tap onPress={onPress} style={{ minHeight: 44, justifyContent: 'center' }}>
          <Text style={s.link}>{action}</Text>
        </Tap>
      )}
    </View>
  );
}
export function Row({ title, sub, icon, right, onPress, tone = blue, style }) {
  return (
    <Tap style={[s.h, s.line, style]} onPress={onPress}>
      {icon && (
        <View style={[s.icon, { backgroundColor: tone + '12' }]}>
          <Icon name={icon} color={tone} size={20} />
        </View>
      )}
      <View style={s.flex}>
        <Text style={s.label}>{title}</Text>
        {sub && <Text style={s.sub}>{sub}</Text>}
      </View>
      {typeof right === 'string' ? (
        <Text style={s.link}>{right}</Text>
      ) : (
        right || <Icon name="right" size={16} />
      )}
    </Tap>
  );
}
export function Choices({ items }) {
  return (
    <View style={s.row}>
      {items.map(([icon, title, onPress]) => (
        <Tap key={title} onPress={onPress} style={s.choice}>
          <Icon name={icon} color={blue} size={20} />
          <Text style={[s.label, { fontSize: 13, textAlign: 'center' }]}>{title}</Text>
        </Tap>
      ))}
    </View>
  );
}
export function Switcher({ items, value, onChange }) {
  return (
    <View style={{ flexDirection: 'row', backgroundColor: '#EDF3F8', padding: 4, borderRadius: 14 }}>
      {items.map((label, i) => (
        <Tap
          key={label}
          onPress={() => onChange(i)}
          accessibilityState={{ selected: value === i }}
          style={[
            s.flex,
            { minHeight: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 11 },
            value === i && { backgroundColor: 'white' },
          ]}
        >
          <Text style={[s.link, value !== i && { color: colors.navy }]}>{label}</Text>
        </Tap>
      ))}
    </View>
  );
}
export function Route({ from, to }) {
  return (
    <View style={{ gap: 11, marginVertical: 13 }}>
      <View
        style={{
          position: 'absolute',
          top: 10,
          bottom: 10,
          left: 5,
          width: 2,
          backgroundColor: colors.blueLine,
        }}
      />
      {[from, to].map((place, i) => (
        <View key={i} style={[s.row, { alignItems: 'center' }]}>
          <View
            style={{
              width: 12,
              height: 12,
              borderRadius: i ? 3 : 6,
              backgroundColor: i ? colors.navy : blue,
            }}
          />
          <Text style={[s.label, s.flex]}>{place}</Text>
        </View>
      ))}
    </View>
  );
}
