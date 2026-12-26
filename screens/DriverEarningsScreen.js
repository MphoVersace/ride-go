import { useState } from 'react';
import { Text, View } from 'react-native';
import { Page, Section, Row, Switcher, s, blue, green } from '../dashboard/Layout';
import { driverTrips } from '../dashboard/data';
const periods = [
  {
    title: 'Today',
    amount: 'R850',
    summary: '8 trips · R106 average fare',
    labels: ['08', '09', '10', '11', '12', '13', '14'],
    bars: [85, 120, 98, 142, 112, 168, 125],
  },
  {
    title: 'This week',
    amount: 'R4,280',
    summary: '37 trips · R116 average fare',
    labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    bars: [395, 555, 460, 690, 570, 760, 850],
  },
  {
    title: 'This month',
    amount: 'R16,940',
    summary: '142 trips · R119 average fare',
    labels: ['W1', 'W2', 'W3', 'W4'],
    bars: [3760, 4100, 4800, 4280],
  },
];
export default function DriverEarningsScreen({ navigation }) {
  const [period, setPeriod] = useState(1);
  const [open, setOpen] = useState(false);
  const info = periods[period];
  const earnings = driverTrips
    .filter((t) => t.status === 'Completed' && (period !== 0 || t.date === 'Today'))
    .map((t) => {
      const fare = Number(t.fare.slice(1));
      const fee = Math.round(fare * 0.17);
      return { ...t, rideEarnings: t.fare, rideGoFee: '-R' + fee, netEarnings: 'R' + (fare - fee) };
    });
  return (
    <Page driver index={2} title="Earnings">
      <Switcher items={['Today', 'Week', 'Month']} value={period} onChange={setPeriod} />
      <View style={[s.card, s.dark, s.gap]}>
        <Text style={[s.kicker, s.light]}>{info.title}</Text>
        <View style={s.h}>
          <Text style={[s.title, s.white]}>{info.amount}</Text>
          <Text style={s.pill}>+12%</Text>
        </View>
        <Text style={[s.sub, s.light]}>{info.summary}</Text>
      </View>
      <View style={[s.row, { alignItems: 'flex-end', marginTop: 12 }]}>
        {info.bars.map((v, i) => (
          <View key={i} accessible accessibilityLabel={info.labels[i] + ', R' + v} style={s.flex}>
            <View
              style={{
                height: (v / Math.max(...info.bars)) * 90,
                backgroundColor: i === info.bars.length - 1 ? blue : '#7CBFFF',
                borderTopLeftRadius: 6,
                borderTopRightRadius: 6,
              }}
            />
            <Text style={[s.sub, { textAlign: 'center' }]}>{info.labels[i]}</Text>
          </View>
        ))}
      </View>
      <Section title="Trip earnings" action="All trips" onPress={() => navigation.navigate('DriverTrips')} />
      {earnings.slice(0, 2).map((t) => (
        <Row
          key={t.id}
          icon="wallet"
          tone={green}
          title={t.pickup}
          sub={t.time + ' · ' + t.distance}
          right={t.fare}
          onPress={() => navigation.navigate('DriverEarningsDetails', { earning: t })}
        />
      ))}
      <Row
        icon="card"
        title="Payout details"
        sub="View recent net earnings"
        right={open ? 'Hide' : 'Show'}
        onPress={() => setOpen(!open)}
      />
      {open && (
        <View style={s.card}>
          <Text style={s.label}>Recent trips after fees</Text>
          {earnings.map((t) => (
            <Text key={t.id} style={s.sub}>
              {t.pickup} · {t.netEarnings}
            </Text>
          ))}
          <Text style={s.sub}>Sample amounts only. No transfers are made.</Text>
        </View>
      )}
    </Page>
  );
}
