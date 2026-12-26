import { useEffect } from 'react';
import PickupLayout from '../rides/PickupLayout';
import { SearchPulse } from '../rides/PickupVisual';
import { TripLayout } from '../rides/TripLayout';
import { openScreen } from '../navigation/routes';
import { demoDriver } from '../rides/trip';
import { Action } from '../ui/AuthLayout';
export default function RideSearchingScreen({ navigation, route }) {
  const trip = route.params;
  const ready = Boolean(trip?.pickup && trip?.destination && trip?.selectedRide);

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => navigation.replace('DriverFound', { ...trip, driver: demoDriver }), 3600);
    return () => clearTimeout(timer);
  }, [navigation, ready, trip]);

  if (!ready)
    return (
      <TripLayout
        title="No active request"
        footer={<Action title="Return home" onPress={() => openScreen(navigation, 'RiderHome')} />}
      />
    );

  return (
    <PickupLayout
      trip={trip}
      title="Finding your driver"
      subtitle={'Searching near ' + trip.pickup.label}
      visual={<SearchPulse />}
      onAction={() => navigation.goBack()}
    />
  );
}
