import { usePreviewAccount } from '../auth/PreviewAccount';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Action } from '../ui/AuthLayout';
import { IntroHeading, IntroLayout } from '../ui/IntroLayout';
import Icon from '../ui/Icon';
import { colors } from '../ui/theme';
import { enterApp } from '../navigation/routes';

export default function AccountScreen({ navigation }) {
  const { startPreview } = usePreviewAccount();
  function preview(role) {
    startPreview(role);
    enterApp(navigation, role);
  }

  return (
    <IntroLayout back={navigation.canGoBack() ? () => navigation.goBack() : undefined}>
      <View style={styles.body}>
        <IntroHeading icon="compass" title="Welcome to" accent="RideGo" description="Book a ride or get behind the wheel." />
      </View>
      <View style={styles.actions}>
        <Action title="Create an account" onPress={() => navigation.navigate('AccountType')} />
        <Action title="Log in" secondary icon="lock" onPress={() => navigation.navigate('Login')} />
      </View>
      <View style={styles.preview}>
        <Text style={styles.label}>Explore with sample data</Text>
        <View style={styles.row}>
          {['rider', 'driver'].map(role => (
            <Pressable
              key={role}
              accessibilityRole="button"
              accessibilityLabel={`Preview as a ${role}`}
              onPress={() => preview(role)}
              style={({ pressed }) => [styles.option, pressed && styles.pressed]}
            >
              <Icon name={role === 'rider' ? 'user' : 'car'} size={19} color={colors.blueInk} />
              <Text style={styles.role}>{role === 'rider' ? 'Rider' : 'Driver'}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </IntroLayout>
  );
}

const styles = StyleSheet.create({
  body: { flexGrow: 1, justifyContent: 'center' },
  actions: { gap: 12 },
  preview: { borderTopWidth: 1, borderColor: colors.line, paddingTop: 20, gap: 12 },
  label: { fontSize: 14, fontWeight: '600', color: colors.muted },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  option: { flexGrow: 1, flexBasis: 120, minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 14, borderWidth: 1, borderColor: colors.line },
  pressed: { backgroundColor: colors.blueTint },
  role: { color: colors.blueInk, fontWeight: '700', fontSize: 16 },
});
