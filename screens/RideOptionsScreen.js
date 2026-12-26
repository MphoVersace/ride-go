import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import RideMap from '../rides/RideMap';
import RideCar from '../rides/RideCar';
import SlideToConfirm from '../rides/SlideToConfirm';
import { TripLayout } from '../rides/TripLayout';
import { useRoadPreview } from '../rides/useRoadPreview';
import { rideTiers } from '../rides/trip';
import { Action } from '../ui/AuthLayout';
import Icon from '../ui/Icon';
import { colors } from '../ui/theme';
import { Tap, s, blue } from '../dashboard/Layout';

const demoPayments = ['Cash', 'Card'];

export default function RideOptionsScreen({ navigation, route }) {
  const { pickup, destination } = route.params ?? {};
  const [selectedRideId, setSelectedRideId] = useState(route.params?.selectedRideId || rideTiers[0].id);
  const [paymentMethod, setPaymentMethod] = useState(route.params?.paymentMethod || demoPayments[0]);
  const { road, summary } = useRoadPreview(pickup, destination);
  const { height, width } = useWindowDimensions();
  const selectedRide = rideTiers.find((t) => t.id === selectedRideId) ?? rideTiers[0];

  if (!pickup || !destination) {
    return (
      <TripLayout title="Choose a ride">
        <Action
          title="Set your pickup and destination"
          onPress={() => navigation.replace('DestinationSearch')}
        />
      </TripLayout>
    );
  }
  const edit = () =>
    navigation.navigate('DestinationSearch', {
      pickup,
      destination,
      selectedRideId,
      paymentMethod,
      editRide: true,
    });
  const confirm = () =>
    navigation.navigate('RideSearching', { pickup, destination, selectedRide, paymentMethod, road });
  return (
    <SafeAreaView style={s.screen}>
      <StatusBar style="dark" />
      <View style={styles.page}>
        <View style={[s.h, styles.header]}>
          <Tap accessibilityLabel="Go back" style={styles.back} onPress={() => navigation.goBack()}>
            <Icon name="back" size={20} />
          </Tap>
          <Text accessibilityRole="header" style={[s.heading, s.flex, { fontSize: 22 }]}>
            Choose a ride
          </Text>
          <Tap onPress={edit} accessibilityLabel="Edit pickup or destination" style={styles.edit}>
            <Text style={s.link}>Edit trip</Text>
          </Tap>
        </View>
        <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          <RideMap
            pickup={pickup.coordinate}
            destination={destination.coordinate}
            points={road?.points || [pickup.coordinate, destination.coordinate]}
            preview={!road}
            height={Math.min(255, Math.max(165, Math.round(height * 0.25)))}
          />
          <Tap onPress={edit} style={[s.h, styles.stops]}>
            <View style={styles.line}>
              <View style={styles.origin} />
              <View style={styles.connector} />
              <View style={styles.end} />
            </View>
            <View style={[s.flex, { gap: 6 }]}>
              <Text numberOfLines={1} style={styles.pickup}>
                {pickup.label}
              </Text>
              <Text numberOfLines={1} style={s.label}>
                {destination.label}
              </Text>
            </View>
            <Text style={[styles.summary, { maxWidth: width < 360 ? 96 : 130 }]}>{summary}</Text>
          </Tap>
          <View style={{ gap: 8 }} accessibilityRole="radiogroup" accessibilityLabel="Ride type">
            {rideTiers.map((tier) => {
              const selected = tier.id === selectedRide.id;
              return (
                <Tap
                  key={tier.id}
                  accessibilityRole="radio"
                  aria-checked={selected}
                  accessibilityState={{ checked: selected }}
                  accessibilityLabel={[
                    tier.name,
                    tier.capacity + ' seats',
                    tier.eta,
                    tier.price,
                    tier.description,
                  ].join(', ')}
                  onPress={() => setSelectedRideId(tier.id)}
                  style={[s.h, styles.tier, selected && styles.selected]}
                >
                  <RideCar id={tier.id} />
                  <View style={s.flex}>
                    <Text style={[s.label, { fontSize: 16 }]}>{tier.name}</Text>
                    <Text style={styles.meta}>
                      {tier.eta} · {tier.capacity} seats
                    </Text>
                    {selected && <Text style={styles.benefit}>{tier.description}</Text>}
                  </View>
                  <Text style={[s.heading, { fontSize: 17, color: selected ? blue : colors.navy }]}>
                    {tier.price}
                  </Text>
                  <View style={[styles.radio, selected && { backgroundColor: blue, borderColor: blue }]}>
                    {selected && <Icon name="check" size={13} color="white" />}
                  </View>
                </Tap>
              );
            })}
          </View>
        </ScrollView>
        <View style={styles.footer}>
          <View style={s.h}>
            <View
              style={styles.payments}
              accessibilityRole="radiogroup"
              accessibilityLabel="Payment preference"
            >
              {demoPayments.map((method) => (
                <Tap
                  key={method}
                  accessibilityRole="radio"
                  aria-checked={paymentMethod === method}
                  accessibilityState={{ checked: paymentMethod === method }}
                  accessibilityLabel={method}
                  style={[styles.payment, method === paymentMethod && styles.active]}
                  onPress={() => setPaymentMethod(method)}
                >
                  {width >= 360 && <Icon name={method === 'Cash' ? 'wallet' : 'card'} size={16} />}
                  <Text style={styles.method}>{method}</Text>
                </Tap>
              ))}
            </View>
            <View style={{ alignItems: 'flex-end', flexShrink: 1 }}>
              <Text style={s.heading}>{selectedRide.price}</Text>
              <Text style={styles.meta}>Demo · No charge</Text>
            </View>
          </View>
          <SlideToConfirm key={selectedRide.id} label="Slide to confirm" onConfirm={confirm} />
        </View>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 620, alignSelf: 'center', flex: 1 },
  header: { paddingVertical: 8, paddingHorizontal: 16 },
  back: {
    height: 44,
    width: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    backgroundColor: '#F0F6FD',
  },
  edit: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 5 },
  body: { paddingHorizontal: 16, paddingBottom: 16 },
  stops: { paddingVertical: 14, paddingHorizontal: 6 },
  line: { alignItems: 'center', alignSelf: 'stretch', paddingVertical: 3 },
  origin: { width: 11, height: 11, borderRadius: 6, borderColor: blue, borderWidth: 3 },
  connector: { width: 2, flex: 1, backgroundColor: colors.blueLine },
  end: { width: 10, height: 10, borderRadius: 3, backgroundColor: colors.navy },
  pickup: { fontSize: 13, color: colors.muted, fontWeight: '500' },
  summary: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.blueInk,
    backgroundColor: colors.blueTint,
    padding: 8,
    borderRadius: 12,
    overflow: 'hidden',
  },
  tier: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    gap: 8,
    borderWidth: 1.5,
    borderRadius: 18,
    borderColor: '#E2EAF3',
    minHeight: 65,
  },
  selected: { backgroundColor: '#F1F8FF', borderColor: blue },
  radio: {
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderRadius: 10,
    borderColor: '#BFCDDD',
  },
  meta: { fontSize: 12, color: colors.muted, marginTop: 3 },
  benefit: { fontSize: 12, color: colors.blueInk, fontWeight: '600', marginTop: 4 },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderColor: colors.line,
    gap: 9,
  },
  payments: { flexDirection: 'row', backgroundColor: '#EDF3F8', borderRadius: 15, padding: 3 },
  payment: {
    flexDirection: 'row',
    gap: 5,
    paddingHorizontal: 10,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  active: {
    backgroundColor: 'white',
    shadowColor: colors.navy,
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  method: { fontSize: 13, fontWeight: '700', color: colors.navy },
});
