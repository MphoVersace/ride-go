import { useEffect, useMemo, useState } from 'react';
import { openScreen } from '../navigation/routes';
import { TripLayout } from '../rides/TripLayout';
import PickupLayout, { DriverIdentity } from '../rides/PickupLayout';
import { Approach } from '../rides/PickupVisual';
import { useDemoProgress } from '../rides/TrackingTrip';
import { demoPlaces, loadRoadRoute } from '../rides/trip';
import { Action } from '../ui/AuthLayout';

const arrivalMs = 13000;

export default function DriverFoundScreen({ navigation, route }) {
  const trip = route.params;
  const pickup = trip?.pickup?.coordinate;
  const [approachRoute, setApproachRoute] = useState(undefined);
  const origin = useMemo(() => {
    if (!pickup) return null;
    const nearby = demoPlaces.find((place) =>
      place.coordinate.every((value, axis) => value === pickup[axis]),
    );
    if (!nearby) return [pickup[0] + 0.014, pickup[1] + 0.011];
    return demoPlaces.find(
      (place) => place.label === (nearby === demoPlaces[3] ? 'Sandton City' : 'Woodmead Retail Park'),
    ).coordinate;
  }, [pickup]);

  useEffect(() => {
    if (!pickup || !origin) return;
    const pending = new AbortController();
    let active = true;
    const timeout = setTimeout(() => pending.abort(), 3500);
    loadRoadRoute(origin, pickup, pending.signal)
      .then((road) => {
        if (active) setApproachRoute(road);
      })
      .catch(() => {
        if (active) setApproachRoute(null);
      })
      .finally(() => clearTimeout(timeout));
    return () => {
      active = false;
      clearTimeout(timeout);
      pending.abort();
    };
  }, [origin, pickup]);

  const progress = useDemoProgress(arrivalMs, approachRoute !== undefined);
  const path = useMemo(() => approachRoute?.points || [origin, pickup], [approachRoute, origin, pickup]);

  if (!pickup || !trip?.destination || !trip?.driver || !trip?.selectedRide) {
    return (
      <TripLayout
        title="No active ride"
        footer={<Action title="Return home" onPress={() => openScreen(navigation, 'RiderHome')} />}
      />
    );
  }

  const arrived = progress === 1;
  const seconds = Math.ceil(((1 - progress) * arrivalMs) / 1000);
  const subtitle = arrived
    ? 'Meet ' + trip.driver.name + ' at ' + trip.pickup.label
    : approachRoute === undefined
      ? 'Pickup at ' + trip.pickup.label
      : 'Pickup in ' + seconds + 's · ' + trip.pickup.label;
  return (
    <PickupLayout
      trip={trip}
      arrived={arrived}
      title={arrived ? 'Your driver is here' : 'Driver on the way'}
      subtitle={subtitle}
      visual={<Approach path={path} road={approachRoute} progress={progress} pickup={pickup} />}
      onAction={() =>
        arrived ? navigation.replace('RideInProgress', trip) : openScreen(navigation, 'RiderHome')
      }
    >
      <DriverIdentity driver={trip.driver} />
    </PickupLayout>
  );
}
