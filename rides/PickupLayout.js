import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Icon from '../ui/Icon';
import { colors } from '../ui/theme';
import { Tap, Button, s, blue } from '../dashboard/Layout';

function Stop({ label, place, first }) {
  return (
    <View style={styles.stop}>
      <View style={first ? styles.start : styles.end} />
      <View style={s.flex}>
        <Text style={styles.caption}>{label}</Text>
        <Text style={[s.label, { marginTop: 3 }]}>{place.label}</Text>
      </View>
    </View>
  );
}

export function TripSummary({ trip }) {
  const { pickup, destination, selectedRide, road, paymentMethod } = trip;
  return (
    <View style={styles.summary}>
      <View style={styles.row}>
        <View style={styles.icon}>
          <Icon name="car" color={blue} size={23} />
        </View>
        <View style={s.flex}>
          <Text style={s.heading}>{selectedRide.name}</Text>
          <Text style={s.sub}>
            {paymentMethod}
            {road ? '  ·  ' + road.km.toFixed(1) + ' km  ·  ' + road.minutes + ' min' : ''}
          </Text>
        </View>
        <Text style={s.big}>{selectedRide.price}</Text>
      </View>
      <View style={styles.stops}>
        <View style={styles.connector} />
        <Stop label="Pickup" place={pickup} first />
        <Stop label="Destination" place={destination} />
      </View>
    </View>
  );
}

export function DriverIdentity({ driver }) {
  return (
    <View style={styles.identity}>
      <View style={styles.row}>
        <View style={styles.avatar}>
          <Text style={[s.heading, { color: colors.blueInk }]}>{driver.initials}</Text>
        </View>
        <View style={s.flex}>
          <Text style={s.heading}>{driver.name}</Text>
          <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center', marginTop: 4 }}>
            <Icon name="star" size={15} color="#B56A00" />
            <Text style={styles.rating}>{driver.rating}</Text>
          </View>
        </View>
      </View>
      <View style={styles.vehicle}>
        <Text style={[s.label, s.flex]}>{driver.vehicle}</Text>
        <Text selectable style={styles.plate}>
          {driver.plate}
        </Text>
      </View>
    </View>
  );
}

export default function PickupLayout({ title, subtitle, visual, trip, arrived = false, onAction, children }) {
  const { height } = useWindowDimensions();
  const matched = Boolean(trip.driver);
  return (
    <SafeAreaView style={styles.page} edges={['top', 'left', 'right']}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, { paddingTop: height < 680 ? 14 : 24 }]}>
          <View style={styles.row}>
            <View style={styles.dot} />
            <Text style={styles.kicker}>DEMO RIDE</Text>
            <View style={{ flex: 1 }} />
            {[0, 1, 2].map((i) => (
              <View
                key={i}
                style={[
                  styles.step,
                  (i === 0 || (i === 1 && matched) || arrived) && { backgroundColor: colors.blue },
                ]}
              />
            ))}
          </View>
          <Text accessibilityRole="header" style={styles.title}>
            {title}
          </Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
          {visual}
        </View>
        <View style={styles.sheet}>
          <View style={styles.inner}>
            {children}
            <TripSummary trip={trip} />
          </View>
        </View>
      </ScrollView>
      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <View style={styles.inner}>
          {arrived ? (
            <Button title="Start ride" icon="arrow" onPress={onAction} />
          ) : (
            <Tap style={styles.cancel} onPress={onAction}>
              <Icon name="close" size={18} />
              <Text style={s.label}>{matched ? 'Cancel ride' : 'Cancel request'}</Text>
            </Tap>
          )}
        </View>
      </SafeAreaView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.navy },
  hero: { paddingHorizontal: 22, maxWidth: 580, alignSelf: 'center', width: '100%', paddingBottom: 44 },
  row: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  dot: { width: 7, height: 7, borderRadius: 5, backgroundColor: colors.blue },
  kicker: { fontSize: 11, color: '#93D8FF', fontWeight: '800', letterSpacing: 1.8 },
  step: { width: 20, height: 4, borderRadius: 2, backgroundColor: '#304569' },
  title: { marginTop: 17, fontSize: 30, fontWeight: '800', letterSpacing: -1.1, color: 'white' },
  subtitle: { marginTop: 6, fontSize: 15, lineHeight: 21, color: '#BDD6EF' },
  sheet: {
    backgroundColor: 'white',
    flexGrow: 1,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -28,
    paddingTop: 20,
  },
  inner: { maxWidth: 580, alignSelf: 'center', width: '100%', paddingHorizontal: 22 },
  summary: { paddingTop: 4, paddingBottom: 14 },
  identity: { paddingBottom: 14, marginBottom: 12, borderBottomWidth: 1, borderColor: colors.line, gap: 12 },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.blueTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rating: { color: colors.muted, fontSize: 14, fontWeight: '700' },
  vehicle: {
    backgroundColor: '#EEF5FD',
    borderRadius: 15,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  plate: {
    fontWeight: '900',
    fontSize: 15,
    letterSpacing: 0.65,
    color: colors.navy,
    borderRadius: 7,
    borderColor: '#ADC3DC',
    borderWidth: 1,
    backgroundColor: 'white',
    overflow: 'hidden',
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  icon: {
    height: 43,
    width: 43,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EDF6FF',
    borderRadius: 14,
  },
  stops: { gap: 18, marginTop: 18, position: 'relative' },
  stop: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  connector: {
    position: 'absolute',
    top: 21,
    bottom: 21,
    left: 10,
    width: 2,
    backgroundColor: colors.blueLine,
  },
  start: {
    marginLeft: 4,
    width: 14,
    height: 14,
    borderWidth: 4,
    borderColor: blue,
    backgroundColor: 'white',
    borderRadius: 8,
  },
  end: { width: 14, height: 14, marginLeft: 4, borderRadius: 4, backgroundColor: colors.navy },
  caption: { fontSize: 12, color: '#516683', fontWeight: '500' },
  footer: {
    backgroundColor: 'white',
    paddingTop: 10,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderColor: '#EDF2F8',
  },
  cancel: {
    borderWidth: 1,
    borderColor: '#D5E2F0',
    borderRadius: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 52,
  },
});
