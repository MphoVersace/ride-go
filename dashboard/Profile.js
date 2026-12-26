import { Text, View } from 'react-native';
import { usePreviewAccount } from '../auth/PreviewAccount';
import { leaveApp } from '../navigation/routes';
import { Page, Choices, Section, Row, Tap, s, green } from './Layout';
import Icon from '../ui/Icon';
import { sampleDriver } from '../auth/sampleDriver';
import { saved } from './data';
export default function Profile({ driver = false, navigation }) {
  const { profile, signOut } = usePreviewAccount();
  const user = profile || (driver ? sampleDriver : { firstName: 'Mpho', lastName: 'Mtlomelo' });
  const go = (name) => () => navigation.navigate(name);
  const link = (rider, drv) => go(driver ? drv : rider);
  const vehicle = [user.vehicleMake || 'Toyota', user.vehicleModel || 'Corolla'].join(' ');
  return (
    <Page driver={driver} index={4} title="Your profile">
      <Tap
        style={[s.card, s.dark, s.h, { minHeight: 108 }]}
        onPress={link('EditProfile', 'DriverEditProfile')}
      >
        <View
          style={{
            width: 54,
            height: 54,
            borderRadius: 27,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#BCEAFF',
          }}
        >
          <Text style={s.heading}>
            {user.firstName?.[0]}
            {user.lastName?.[0]}
          </Text>
        </View>
        <View style={s.flex}>
          <Text style={[s.heading, s.white]}>
            {user.firstName} {user.lastName}
          </Text>
          <Text style={[s.sub, s.light]}>{driver ? '4.9 rating · 142 trips' : 'Rider · Johannesburg'}</Text>
        </View>
        <Text style={s.white}>Edit</Text>
      </Tap>
      <View style={s.gap}>
        <Choices
          items={[
            driver ? ['wallet', 'Earnings', go('DriverEarnings')] : ['card', 'Payment', go('PaymentMethods')],
            ['route', 'Trips', link('RideHistory', 'DriverTrips')],
            ['headset', 'Help', link('HelpSupport', 'DriverHelp')],
          ]}
        />
      </View>
      <Section title={driver ? 'Your vehicle' : 'Ride preferences'} />
      {driver ? (
        <>
          <Row
            icon="car"
            title={vehicle}
            sub={(user.vehicleColor || 'White') + ' · ' + (user.licensePlate || 'GP 123 456')}
            onPress={go('DriverVehicle')}
          />
          <Row
            icon="document"
            title="Driver documents"
            sub="Licence and inspection"
            right={
              user.sample ? (
                <Text style={[s.pill, { color: green, backgroundColor: '#DEF8EE' }]}>Verified</Text>
              ) : null
            }
            onPress={go('DriverDocuments')}
          />
        </>
      ) : (
        <Row
          icon="pin"
          title="Saved places"
          sub={saved(profile)
            .map((p) => p.name)
            .join(', ')}
          onPress={go('SavedPlaces')}
        />
      )}
      <Row icon="shield" title="Safety centre" onPress={link('SafetyCentre', 'DriverSafety')} />
      <Section title="Account" />
      <Row icon="bell" title="Notifications" onPress={link('Notifications', 'DriverNotifications')} />
      <Row icon="settings" title="Settings and privacy" onPress={link('Settings', 'DriverSettings')} />
      <Tap
        style={[s.row, { paddingVertical: 17, alignItems: 'center' }]}
        onPress={() => {
          signOut();
          leaveApp(navigation);
        }}
      >
        <Icon name="logout" size={18} />
        <Text style={s.label}>Sign out</Text>
      </Tap>
    </Page>
  );
}
