import { useState } from 'react';
import { Text, View } from 'react-native';
import { Page, Switcher, Row, Section, Tap, Route, s, green } from './Layout';
import RideMap from '../rides/RideMap';
import { riderTrips, driverTrips } from './data';
import { demoPlaces } from '../rides/trip';
export default function Trips({ driver = false, navigation }) {
  const [filter, setFilter] = useState(0);
  const options = ['All', 'Completed', 'Cancelled'];
  const trips = (driver ? driverTrips : riderTrips).filter((t) => !filter || t.status === options[filter]);
  const [first, ...rest] = trips;
  function details(t) {
    if (driver) navigation.navigate('DriverTripDetails', { trip: t });
    else navigation.navigate('TripDetails', { ride: t });
  }
  function repeat() {
    navigation.navigate('DestinationSearch', {
      pickup: demoPlaces.find((p) => p.label === first.pickup),
      destination: demoPlaces.find((p) => p.label === first.destination),
    });
  }
  const start = demoPlaces.find((place) => place.label === first.pickup);
  const end = demoPlaces.find((place) => place.label === first.destination);
  const completed = first.status === 'Completed';
  return (
    <Page driver={driver} index={1} title="Your trips">
      <Switcher items={options} value={filter} onChange={setFilter} />
      <Section title={first.date} />
      <View style={[s.card, { marginTop: 0, padding: 0, overflow: 'hidden' }]}>
        {start && end && (
          <RideMap height={146} pickup={start.coordinate} destination={end.coordinate} interactive={false} />
        )}
        <Tap accessibilityLabel="View trip details" onPress={() => details(first)}>
          <View style={{ paddingHorizontal: 14, paddingTop: 12 }}>
            <View style={s.h}>
              <Text
                style={[
                  s.pill,
                  {
                    backgroundColor: completed ? '#DEF8EE' : '#FFF1DB',
                    color: completed ? green : '#985316',
                  },
                ]}
              >
                {first.status}
              </Text>
              <Text style={s.big}>{completed ? first.fare : 'R0'}</Text>
            </View>
            <Route from={first.pickup} to={first.destination} />
          </View>
        </Tap>
        <View style={[s.h, { paddingHorizontal: 14, paddingBottom: 10 }]}>
          <Text style={[s.sub, s.flex]}>
            {[first.time, first.duration, first.distance].filter(Boolean).join(' · ')}
          </Text>
          <Tap style={{ paddingVertical: 6 }} onPress={driver || !completed ? () => details(first) : repeat}>
            <Text style={s.pill}>{!completed ? 'Details' : driver ? 'View fare' : 'Ride again'}</Text>
          </Tap>
        </View>
      </View>
      {rest.map((t) => (
        <Row
          key={t.id}
          icon={driver ? 'user' : 'car'}
          title={t.pickup + ' → ' + t.destination}
          sub={[t.rider || t.rideType, t.date, t.time].join(' · ')}
          right={t.status === 'Cancelled' ? 'Cancelled' : t.fare}
          onPress={() => details(t)}
        />
      ))}
    </Page>
  );
}
