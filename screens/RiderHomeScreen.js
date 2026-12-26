import { useState } from 'react';
import { Text, View } from 'react-native';
import { usePreviewAccount } from '../auth/PreviewAccount';
import { currentPickup, demoPlaces } from '../rides/trip';
import RideMap from '../rides/RideMap';
import MapPreview from '../dashboard/MapPreview';
import { saved } from '../dashboard/data';
import { Page, s, Row, Button, Section, Choices } from '../dashboard/Layout';

export default function RiderHomeScreen({ navigation }) {
  const { profile } = usePreviewAccount();
  const [pickup, setPickup] = useState(profile?.sample ? demoPlaces[1] : null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  async function locate() {
    if (busy) return;
    setBusy(true);
    setMessage('');
    try {
      setPickup(await currentPickup());
    } catch {
      setMessage('Location unavailable. Enter a pickup in Where to?');
    } finally {
      setBusy(false);
    }
  }
  function plan(destination) {
    navigation.navigate('DestinationSearch', { pickup, destination });
  }
  function quick(name) {
    const item = saved(profile).find((p) => p.name === name);
    if (item) plan(item.place);
    else navigation.navigate('SavedPlaces');
  }
  const live = pickup?.label === 'Current location';
  return (
    <Page index={0} title="Hello," accent={(profile?.firstName || 'Mpho') + '.'}>
      {live ? (
        <RideMap pickup={pickup.coordinate} height={222} />
      ) : (
        <MapPreview badge="3 min pickup · Preview" />
      )}
      <View style={[s.sheet, live && { marginTop: 8 }]}>
        <Row
          style={{ borderBottomWidth: 0, paddingTop: 0, minHeight: 44 }}
          icon="compass"
          title={pickup?.label || 'Set your pickup'}
          sub="Pickup location"
          right="Change"
          onPress={() => plan()}
        />
        <Button title="Where to?" icon="search" onPress={() => plan()} />
      </View>
      {message ? <Text style={s.sub}>{message}</Text> : null}
      <Section title="Quick trips" action="All places" onPress={() => navigation.navigate('SavedPlaces')} />
      <Choices
        items={[
          ['home', 'Home', () => quick('Home')],
          ['work', 'Work', () => quick('Work')],
          ['clock', 'Recent', () => navigation.navigate('RideHistory')],
        ]}
      />
      {[demoPlaces[2], demoPlaces[0]].map((place) => (
        <Row
          key={place.label}
          icon="pin"
          title={place.label}
          sub={place.detail}
          right={<Text style={s.pill}>From R75</Text>}
          onPress={() => plan(place)}
        />
      ))}
      <Row icon="compass" title={busy ? 'Locating…' : 'Use current location'} onPress={locate} />
    </Page>
  );
}
