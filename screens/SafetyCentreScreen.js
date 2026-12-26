import { useState } from 'react';
import { Text, View, TextInput, Share, Platform } from 'react-native';
import { demoDriver } from '../rides/trip';
import { usePreviewAccount } from '../auth/PreviewAccount';
import { Page, Row, Section, Tap, Button, s } from '../dashboard/Layout';
import Icon from '../ui/Icon';
import { colors } from '../ui/theme';
import { riderTrips } from '../dashboard/data';
export default function SafetyCentreScreen({ navigation }) {
  const { profile, updateProfile } = usePreviewAccount();
  const [panel, setPanel] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const toggle = (name) => {
    setPanel(panel === name ? '' : name);
    setMessage('');
  };
  const contacts = profile?.contacts || [];
  const ride = riderTrips[0];
  const summary = [
    'RideGo sample trip',
    ride.pickup + ' to ' + ride.destination,
    demoDriver.name,
    demoDriver.vehicle,
    demoDriver.plate,
  ].join(' · ');
  async function share() {
    try {
      await Share.share({ message: summary });
    } catch {
      setMessage('Sharing is unavailable. Copy the trip text above.');
    }
  }
  return (
    <Page index={3} title="Safety centre">
      <View style={[s.card, { backgroundColor: '#FFF4F1', borderColor: '#FFD7CF' }]}>
        <View style={s.h}>
          <Text style={[s.heading, { color: colors.danger }]}>Need urgent help?</Text>
          <Icon name="phone" color={colors.danger} />
        </View>
        <Text style={s.sub}>In South Africa, dial 112 from a mobile phone.</Text>
        <Button
          style={[s.gap, { backgroundColor: colors.danger }]}
          title="Emergency assistance"
          onPress={() => toggle('emergency')}
        />
        {panel === 'emergency' && (
          <Text selectable style={s.sub}>
            Police 10111 · Ambulance 10177. Call directly and give your location. This preview does not
            dispatch help.
          </Text>
        )}
      </View>
      <Section title="Last ride · Preview" />
      <Row
        icon="car"
        title={demoDriver.name}
        sub={demoDriver.vehicle + ' · ' + demoDriver.plate}
        onPress={() => navigation.navigate('TripDetails', { ride })}
      />
      <View style={[s.row, s.gap]}>
        {[
          ['share', 'external', 'Share trip', 'Review details'],
          ['contacts', 'users', 'Trusted contacts', 'Manage contacts'],
        ].map(([id, icon, title, sub]) => (
          <Tap key={id} style={s.tile} onPress={() => toggle(id)}>
            <Icon name={icon} color={colors.blueInk} />
            <Text style={s.label}>{title}</Text>
            <Text style={s.sub}>{sub}</Text>
          </Tap>
        ))}
      </View>
      {panel === 'share' && (
        <View style={s.card}>
          <Text selectable style={s.label}>
            {summary}
          </Text>
          {Platform.OS === 'web' ? (
            <Text style={s.sub}>Select and copy these sample details to share.</Text>
          ) : (
            <Button title="Open share menu" style={s.gap} onPress={share} />
          )}
        </View>
      )}
      {panel === 'contacts' && (
        <View style={s.card}>
          <Text style={s.sub}>For this session only. No automatic alerts are sent.</Text>
          {contacts.map((item) => (
            <Row
              key={item}
              title={item}
              right="Remove"
              onPress={() => updateProfile({ contacts: contacts.filter((c) => c !== item) })}
            />
          ))}
          <TextInput
            accessibilityLabel="Trusted phone number"
            style={s.card}
            placeholder="Phone number"
            keyboardType="phone-pad"
            value={contact}
            onChangeText={setContact}
          />
          <Button
            title="Save contact"
            onPress={() => {
              const phone = contact.replace(/\s/g, '');
              if (!/^\+?\d{7,15}$/.test(phone)) {
                setMessage('Enter a valid phone number.');
                return;
              }
              updateProfile({ contacts: [...new Set([...contacts, phone])] });
              setContact('');
              setMessage('');
            }}
          />
        </View>
      )}
      {message ? <Text style={s.sub}>{message}</Text> : null}
      <Section title="Support" />
      <Row
        icon="headset"
        title="Report a safety issue"
        sub="Get help with a specific ride"
        onPress={() => navigation.navigate('HelpSupport')}
      />
      <Row icon="shield" title="Safety tips" onPress={() => toggle('tips')} />
      {panel === 'tips' && (
        <Text style={s.sub}>
          Check the driver’s name, vehicle and registration before getting in. Share your trip with someone
          you trust and stay aware of your surroundings.
        </Text>
      )}
    </Page>
  );
}
