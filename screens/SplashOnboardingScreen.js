import { useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, PanResponder, Platform, StyleSheet, View } from 'react-native';
import { Action } from '../ui/AuthLayout';
import { IntroHeading, IntroLayout } from '../ui/IntroLayout';
import { colors } from '../ui/theme';

const slides = [
  { motif: 'orbit', label: '01   /   BOOKING', title: 'Your ride.', accent: 'Your way.', description: 'Set your destination and choose a ride that suits you.' },
  { motif: 'turns', label: '02   /   TRACKING', title: 'Follow', accent: 'every turn.', description: 'See your driver approach and follow your trip from pickup to drop-off.' },
  { motif: 'layers', label: '03   /   SAFETY', title: 'Know your', accent: 'driver.', description: 'Check your driver’s details before pickup and find help in the Safety Centre.' },
];

export default function SplashOnboardingScreen({ navigation }) {
  const [index, setIndex] = useState(0);
  const opacity = useRef(new Animated.Value(1)).current;
  const last = index === slides.length - 1;
  const continueToAccount = () => navigation.navigate('Account');
  const swipe = useMemo(() => PanResponder.create({
    onMoveShouldSetPanResponder: (_, { dx, dy }) => Math.abs(dx) > 12 && Math.abs(dx) > 2 * Math.abs(dy),
    onPanResponderRelease: (_, { dx }) => {
      if (Math.abs(dx) > 48) {
        setIndex(page => Math.max(0, Math.min(slides.length - 1, page - Math.sign(dx))));
      }
    },
  }), []);

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled().then(reduced => {
      if (!active || reduced) return;
      opacity.setValue(0.45);
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: Platform.OS !== 'web' }).start();
    });
    return () => {
      active = false;
      opacity.stopAnimation();
      opacity.setValue(1);
    };
  }, [index, opacity]);

  return (
    <IntroLayout motif={slides[index].motif} skip={continueToAccount}>
      <Animated.View {...swipe.panHandlers} style={[styles.body, { opacity }]} accessibilityLiveRegion="polite">
        <IntroHeading {...slides[index]} />
      </Animated.View>
      <View style={styles.progress} accessible accessibilityLabel={`Page ${index + 1} of ${slides.length}`}>
        {slides.map(({ label }, page) => (
          <View key={label} style={[styles.track, page <= index && styles.filled]} />
        ))}
      </View>
      <Action icon={null} title={last ? 'Get started' : 'Next'} onPress={last ? continueToAccount : () => setIndex(index + 1)} />
    </IntroLayout>
  );
}

const styles = StyleSheet.create({
  body: { flexGrow: 1, justifyContent: 'center', paddingVertical: 16, touchAction: 'pan-y' },
  progress: { flexDirection: 'row', gap: 8 },
  track: { flex: 1, height: 4, borderRadius: 2, backgroundColor: colors.line },
  filled: { backgroundColor: colors.blueInk },
});
