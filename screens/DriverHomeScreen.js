import { useState } from 'react';
import { View, Text } from 'react-native';
import { usePreviewAccount } from '../auth/PreviewAccount';
import { sampleDriver } from '../auth/sampleDriver';
import MapPreview from '../dashboard/MapPreview';
import { Page, Route, Row, Section, Button, Tap, s, green } from '../dashboard/Layout';
export default function DriverHomeScreen({ navigation }) {
  const { profile } = usePreviewAccount();
  const [state, setState] = useState(profile?.sample ? 'request' : 'offline');
  const online = state !== 'offline';
  return (
    <Page driver index={0} title="Hello," accent={(profile?.firstName || sampleDriver.firstName) + '.'}>
      <MapPreview dark badge={online ? '● Online · Preview' : 'Offline · Preview'} />
      <View style={s.sheet}>
        {state === 'request' ? (
          <>
            <Tap
              accessibilityLabel="View ride request"
              onPress={() => navigation.navigate('DriverRideRequest')}
            >
              <View style={s.h}>
                <Text style={s.label}>New request</Text>
                <Text style={s.big}>R125</Text>
              </View>
              <Route from="Rosebank Mall · 3 min" to="Sandton City · 8.4 km" />
            </Tap>
            <View style={s.h}>
              <Tap style={{ paddingVertical: 10 }} onPress={() => setState('waiting')}>
                <Text style={s.pill}>Pass</Text>
              </Tap>
              <Button
                style={s.flex}
                title="Accept trip"
                onPress={() => {
                  setState('waiting');
                  navigation.navigate('DriverNavigation');
                }}
              />
            </View>
          </>
        ) : (
          <>
            <Text style={[s.heading, { marginBottom: 12 }]}>
              {online ? 'Looking for trips' : 'You’re offline'}
            </Text>
            <Button
              title={online ? 'Preview next request' : 'Go online'}
              onPress={() => setState('request')}
            />
          </>
        )}
      </View>
      <Section title="Today" action="Earnings" onPress={() => navigation.navigate('DriverEarnings')} />
      <View style={[s.h, { marginBottom: 10 }]}>
        {[
          ['R850', 'Earned'],
          ['8', 'Trips'],
          ['4.9', 'Rating'],
        ].map(([v, t]) => (
          <View key={t}>
            <Text style={s.big}>{v}</Text>
            <Text style={s.sub}>{t}</Text>
          </View>
        ))}
      </View>
      {online && (
        <View style={[s.h, s.line]}>
          <View style={s.flex}>
            <Text style={[s.label, { color: green }]}>Sandton · High demand</Text>
            <Text style={s.sub}>Nearby pickup zone</Text>
          </View>
          <Tap style={{ paddingVertical: 14 }} onPress={() => setState('offline')}>
            <Text style={s.link}>Go offline</Text>
          </Tap>
        </View>
      )}
      <Row
        icon="route"
        title="Your trips"
        sub="View trip history"
        onPress={() => navigation.navigate('DriverTrips')}
      />
    </Page>
  );
}
