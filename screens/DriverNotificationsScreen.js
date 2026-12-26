import { useState } from 'react';
import { Text, View } from 'react-native';
import { Page, Section, Row, Tap, s, green, blue } from '../dashboard/Layout';
const messages = [
  ['wallet', 'Weekly earnings ready', 'R4,280 · 10 min ago', 'DriverEarnings'],
  ['shield', 'Documents verified', 'You’re cleared to drive · 1 hr ago', 'DriverDocuments'],
  ['user', 'Profile updated', 'Yesterday · 16:20', 'DriverProfile'],
  ['shield', 'Driving after dark', 'Monday · 09:00', 'DriverSafety'],
];
export default function DriverNotificationsScreen({ navigation }) {
  const [unread, setUnread] = useState([0, 1]);
  const entry = (i) => {
    const [icon, title, sub, target] = messages[i];
    return (
      <Row
        key={title}
        icon={icon}
        tone={i === 0 ? green : blue}
        title={title}
        sub={sub}
        right={
          unread.includes(i) ? (
            <View
              accessibilityLabel="Unread"
              style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: blue }}
            />
          ) : null
        }
        onPress={() => {
          setUnread((list) => list.filter((id) => id !== i));
          navigation.navigate(target);
        }}
      />
    );
  };
  return (
    <Page driver index={3} title="Alerts">
      <Section
        title={unread.length ? unread.length + ' unread' : 'All caught up'}
        action={unread.length ? 'Mark all read' : null}
        onPress={() => setUnread([])}
      />
      <Tap style={[s.card, s.dark]} onPress={() => navigation.navigate('DriverHome')}>
        <Text style={[s.kicker, s.light]}>Demand nearby</Text>
        <Text style={[s.heading, s.white]}>Sandton City</Text>
        <Text style={[s.sub, s.light]}>More riders are requesting trips here.</Text>
        <Text style={[s.pill, s.gap, { alignSelf: 'flex-start' }]}>View area</Text>
      </Tap>
      {entry(0)}
      {entry(1)}
      <Section title="Earlier" />
      {entry(2)}
      {entry(3)}
    </Page>
  );
}
