import { View, Text } from 'react-native';
import Svg, { Rect, Path, G, Circle, Text as Label } from 'react-native-svg';
import { s, blue } from './Layout';

// Schematic preview only. Real pickup coordinates use RideMap.
export default function MapPreview({ dark = false, route = false, variant = 0, badge, height = 222 }) {
  const small = height < 150;
  const x = small ? [90, 230, 145, 196][variant % 4] : 161;
  const y = small ? 108 : 99;
  return (
    <View style={{ height, borderRadius: small ? 12 : 21, overflow: 'hidden' }}>
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 344 222"
        preserveAspectRatio="xMidYMid slice"
        accessible={false}
      >
        <Rect width={344} height={222} fill={dark ? '#112849' : '#EDF2F5'} />
        <G rotation={-14 + variant * 6} origin="172,111">
          {Array.from({ length: 17 }, (_, i) => (
            <Path
              key={i}
              d={'M-80 ' + (i * 24 - 72) + 'h510'}
              stroke={dark ? '#20395C' : '#D6E2E9'}
              strokeWidth={21}
              strokeDasharray="36 3"
            />
          ))}
          {[
            [0, 0],
            [230, 55],
            [42, 168],
            [300, 118],
            [104, 4],
          ].map(([a, b]) => (
            <Rect key={a} x={a} y={b} rx={5} width={56} height={38} fill={dark ? '#125057' : '#B9E4CC'} />
          ))}
        </G>
        {[
          'M-20 40 Q65 81 127 27 L220 -20',
          'M-10 180 L100 153 Q146 129 204 174 L400 210',
          'M278 -10 L258 75 Q229 132 238 260',
          'M-10 93 L140 112 L420 54',
          'M55 -5 L91 119 L96 250',
        ].map((d) => (
          <G key={d}>
            <Path d={d} stroke={dark ? '#152B4A' : '#C8D7DF'} fill="none" strokeWidth={8} />
            <Path d={d} fill="none" stroke={dark ? '#365478' : 'white'} strokeWidth={5} />
          </G>
        ))}
        {dark &&
          [109, 276].map((cx, i) => (
            <G key={cx}>
              {[65, 52, 38, 24, 12].map((r) => (
                <Circle key={r} cx={cx} cy={i ? 132 : 83} r={r} fill="#26EBBA" opacity={0.12} />
              ))}
            </G>
          ))}
        {!small && (
          <Label x={215} y={36} fill={dark ? 'white' : '#456078'} fontWeight="bold" fontSize={11}>
            {dark ? 'SANDTON' : 'ROSEBANK'}
          </Label>
        )}
        {!dark &&
          !small &&
          [
            [82, 84, -13],
            [265, 107, 22],
            [159, 160, 64],
            [301, 66, -12],
          ].map(([a, b, r]) => (
            <G key={a} transform={'translate(' + a + ' ' + b + ') rotate(' + r + ')'}>
              <Rect x={-5} y={-10} width={10} height={20} rx={3} stroke="white" fill="#102648" />
              <Rect x={-3} y={-5} width={6} height={10} rx={1} fill="#91B4CD" />
              <Rect x={-3} y={-3} width={6} height={6} fill="#233955" />
            </G>
          ))}
        {route ? (
          <G>
            <Path d="M50 134 H120 L143 103 L226 86 H290" fill="none" stroke={blue} strokeWidth={4} />
            <Circle cx={50} cy={134} r={6} fill={blue} stroke="white" strokeWidth={2} />
            <Circle cx={290} cy={86} r={6} fill="#081E41" stroke="white" strokeWidth={2} />
          </G>
        ) : (
          <G>
            <Circle cx={x} cy={y} r={22} fill={blue} opacity={0.22} />
            <Circle cx={x} cy={y} r={10} fill={blue} stroke="white" strokeWidth={3} />
          </G>
        )}
      </Svg>
      {badge && (
        <Text style={[s.pill, { position: 'absolute', top: 12, left: 12, backgroundColor: 'white' }]}>
          {badge}
        </Text>
      )}
    </View>
  );
}
