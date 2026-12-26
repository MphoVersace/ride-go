import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Platform, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Polyline, Line } from 'react-native-svg';
import { useReduceMotion } from '../ui/useReduceMotion';
import { Tap } from '../dashboard/Layout';
import Icon from '../ui/Icon';
import { colors } from '../ui/theme';
import RideMap from './RideMap';
import { positionOnRoute } from './trip';

export function SearchPulse() {
  const pulse = useRef(new Animated.Value(0)).current;
  const reduced = useReduceMotion();
  const { height } = useWindowDimensions();
  useEffect(() => {
    if (reduced) return;
    const loop = Animated.loop(
      Animated.timing(pulse, { toValue: 1, duration: 2100, useNativeDriver: Platform.OS !== 'web' }),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse, reduced]);
  return (
    <View aria-hidden style={[styles.pulse, { height: Math.min(310, Math.max(190, height * 0.35)) }]}>
      {[300, 230, 160, 90].map((r, i) => (
        <View
          key={r}
          style={[
            styles.ring,
            {
              height: r,
              width: r,
              backgroundColor: 'rgba(44,145,240,.09)',
              borderColor: i > 1 ? '#276297' : '#193C67',
            },
          ]}
        />
      ))}
      {!reduced && (
        <Animated.View
          style={[
            styles.ring,
            {
              width: 82,
              height: 82,
              borderColor: '#6AD1FF',
              opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.95, 0] }),
              transform: [{ scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 3.35] }) }],
            },
          ]}
        />
      )}
      {[
        [-99, -52],
        [89, -29],
        [-64, 65],
        [114, 50],
      ].map(([x, y], i) => (
        <View key={i} style={[styles.dot, { transform: [{ translateX: x }, { translateY: y }] }]}>
          <Icon name="car" size={17} color="#BCE7FF" />
        </View>
      ))}
      <View style={styles.pin}>
        <Icon name="pin" size={28} color={colors.navy} />
      </View>
    </View>
  );
}

// Fit actual route vertices to a horizontal strip. This is a progress diagram, not a north-up map.
function projectRoute(path) {
  const [a, b] = path[0];
  const lonScale = Math.cos((a * Math.PI) / 180);
  const relative = path.map(([lat, lon]) => [(lon - b) * lonScale, lat - a]);
  const [dx, dy] = relative[relative.length - 1];
  const angle = Math.atan2(dy, dx);
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const rotated = relative.map(([x, y]) => [x * c + y * s, x * s - y * c]);
  const xs = rotated.map((p) => p[0]),
    ys = rotated.map((p) => p[1]);
  const x0 = Math.min(...xs),
    y0 = Math.min(...ys);
  const rangeX = Math.max(...xs) - x0,
    rangeY = Math.max(...ys) - y0;
  const scale = Math.min(260 / (rangeX || 1), rangeY ? 88 / rangeY : Infinity);
  return ([lat, lon]) => {
    const east = (lon - b) * lonScale,
      north = lat - a;
    return [
      160 + (east * c + north * s - x0 - rangeX / 2) * scale,
      70 + (east * s - north * c - y0 - rangeY / 2) * scale,
    ];
  };
}
export function Approach({ path, road, progress, pickup }) {
  const [map, setMap] = useState(false);
  const canMap = Platform.OS === 'web' || Boolean(process.env.EXPO_PUBLIC_RIDEGO_TILE_URL);
  const reduced = useReduceMotion();
  const fraction = reduced ? Math.floor(progress * 4) / 4 : progress;
  const driver = useMemo(() => positionOnRoute(path, fraction), [path, fraction]);
  const project = useMemo(() => projectRoute(path), [path]);
  const route = useMemo(() => path.map(project), [path, project]);
  const [x, y] = project(driver);
  const end = route[route.length - 1];
  const points = route.map((p) => p.join(',')).join(' ');
  return (
    <View style={{ marginTop: 10 }}>
      {map ? (
        <RideMap height={210} pickup={pickup} driver={driver} points={path} preview={!road} />
      ) : (
        <View style={styles.diagram}>
          <Svg width="100%" height="100%" viewBox="0 0 320 140" accessible={false}>
            {Array.from({ length: 12 }, (_, i) => (
              <Line key={i} x1={i * 30} x2={i * 30} y1={0} y2={140} stroke="#173559" />
            ))}
            {[10, 40, 70, 100, 130].map((y) => (
              <Line key={y} x1={0} x2={320} y1={y} y2={y} stroke="#173559" />
            ))}
            <Polyline points={points} stroke="#184875" strokeWidth={12} fill="none" strokeLinejoin="round" />
            <Polyline
              points={points}
              stroke="#67CAFF"
              strokeWidth={4}
              strokeDasharray={road ? undefined : '5 7'}
              fill="none"
              strokeLinejoin="round"
            />
            <Circle cx={route[0][0]} cy={route[0][1]} r={5} fill="#88DCFF" />
            <Circle cx={end[0]} cy={end[1]} r={10} stroke="white" strokeWidth={4} fill="#0771EB" />
            <Circle cx={x} cy={y} r={23} fill="#60C7FF" opacity={0.28} />
            <Circle cx={x} cy={y} r={16} fill="white" />
          </Svg>
          <View
            style={{
              position: 'absolute',
              top: (y / 140) * 100 + '%',
              left: (x / 320) * 100 + '%',
              marginLeft: -10,
              marginTop: -10,
            }}
          >
            <Icon name={progress === 1 ? 'check' : 'car'} size={20} />
          </View>
        </View>
      )}
      <View style={styles.legend}>
        <Text style={styles.legendText}>
          {progress === 1
            ? 'At pickup'
            : road === undefined
              ? 'Locating driver…'
              : road
                ? 'Road route'
                : 'Direct line preview'}
        </Text>
        {canMap && (
          <Tap style={{ paddingVertical: 11 }} onPress={() => setMap(!map)}>
            <Text style={[styles.legendText, { color: colors.blue, fontWeight: '700' }]}>
              {map ? 'Show route' : 'Street map'}
            </Text>
          </Tap>
        )}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  pulse: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginTop: 12 },
  ring: { position: 'absolute', borderWidth: 1, borderRadius: 180 },
  pin: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.blue,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#4686B9',
    backgroundColor: '#123862',
    alignItems: 'center',
    justifyContent: 'center',
  },
  diagram: {
    width: '100%',
    aspectRatio: 320 / 140,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#0A2549',
  },
  legend: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 35 },
  legendText: { color: '#BBD3EE', fontSize: 13 },
});
