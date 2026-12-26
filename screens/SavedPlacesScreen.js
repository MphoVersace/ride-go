import { useEffect, useRef, useState } from 'react';
import { Text, View, TextInput } from 'react-native';
import { usePreviewAccount } from '../auth/PreviewAccount';
import { findPlaces, demoPlaces } from '../rides/trip';
import { saved, parkhurst } from '../dashboard/data';
import RideMap from '../rides/RideMap';
import { Page, Tap, Section, Row, Button, s } from '../dashboard/Layout';
export default function SavedPlacesScreen({ navigation }) {
  const { profile, updateProfile } = usePreviewAccount();
  const places = saved(profile);
  const [manage, setManage] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState('');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [message, setMessage] = useState('');
  const pending = useRef(null);
  useEffect(() => () => pending.current?.abort(), []);
  function edit(i) {
    pending.current?.abort();
    setEditing(i);
    setName(places[i]?.name || '');
    setQuery('');
    setResults(null);
    setMessage('');
  }
  async function search() {
    if (query.trim().length < 3) {
      setMessage('Enter at least three characters.');
      return;
    }
    pending.current?.abort();
    const request = new AbortController();
    pending.current = request;
    setMessage('Searching…');
    try {
      const matches = await findPlaces(query, request.signal);
      if (!request.signal.aborted) {
        setResults(matches);
        setMessage(matches.length ? '' : 'No matches. Try another address.');
      }
    } catch (error) {
      if (!request.signal.aborted) setMessage(error.message);
    }
  }
  function save(place) {
    const label = name.trim() || place.label;
    if (places.some((item, i) => i !== editing && item.name.toLowerCase() === label.toLowerCase())) {
      setMessage('Choose a different name for this place.');
      return;
    }
    const next = places.slice();
    next[editing] = { name: label, place };
    updateProfile({ savedPlaces: next });
    edit(null);
  }
  if (editing !== null)
    return (
      <Page index={2} title={places[editing] ? 'Edit place' : 'Add a place'}>
        <Section title="Label" action="Cancel" onPress={() => edit(null)} />
        <TextInput
          accessibilityLabel="Label"
          value={name}
          onChangeText={setName}
          placeholder="Home, Work or another label"
          style={s.card}
          maxLength={36}
        />
        <TextInput
          accessibilityLabel="Address"
          value={query}
          onChangeText={(v) => {
            pending.current?.abort();
            setQuery(v);
            setResults(null);
            setMessage('');
          }}
          placeholder="Search by address"
          style={s.card}
          onSubmitEditing={search}
        />
        <Button title="Search" icon="search" onPress={search} />
        {message ? <Text style={s.sub}>{message}</Text> : null}
        <Section title="Select an address to save" />
        {places[editing] && (
          <Row
            icon="check"
            title={places[editing].place.label}
            sub="Keep this address"
            onPress={() => save(places[editing].place)}
          />
        )}
        {(results || [parkhurst, ...demoPlaces]).map((p) => (
          <Row
            key={p.coordinate.join(',') + p.label}
            icon="pin"
            title={p.label}
            sub={p.detail}
            onPress={() => save(p)}
          />
        ))}
        {places[editing] && (
          <Row
            title="Remove from saved places"
            onPress={() => {
              updateProfile({ savedPlaces: places.filter((_, i) => i !== editing) });
              edit(null);
            }}
          />
        )}
      </Page>
    );
  return (
    <Page index={2} title="Saved places">
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 }}>
        {places.map(({ place, name }, i) => (
          <Tap
            key={name}
            style={{ width: '48%', padding: 10, borderRadius: 16, backgroundColor: '#EFF6FD' }}
            onPress={() =>
              manage ? edit(i) : navigation.navigate('DestinationSearch', { destination: place })
            }
          >
            <RideMap height={104} destination={place.coordinate} interactive={false} />
            <Text style={[s.label, { marginTop: 9 }]}>
              {manage ? 'Edit · ' : ''}
              {name}
            </Text>
            <Text style={s.sub}>{place.label}</Text>
          </Tap>
        ))}
      </View>
      <Button style={s.gap} title="Add a place" icon="plus" onPress={() => edit(places.length)} />
      {places.length > 0 && (
        <Row
          icon="pin"
          title={manage ? 'Done' : 'Manage places'}
          sub={manage ? 'Select a place to edit it' : 'Edit labels and addresses'}
          onPress={() => setManage(!manage)}
        />
      )}
      <Text style={s.sub}>Saved for this app session.</Text>
    </Page>
  );
}
