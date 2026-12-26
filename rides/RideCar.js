import Svg, { Circle, Ellipse, Path } from 'react-native-svg';

const paint = { saver: '#30A1F4', comfort: '#B3C5D8', xl: '#29867F', black: '#263751' };

// Side profiles keep the four choices distinguishable at small sizes.
export default function RideCar({ id }) {
  const tall = id === 'xl';
  const compact = id === 'saver';
  const body = tall
    ? 'M6 30L7 12Q8 8 14 8H48L65 20L79 23Q84 24 84 32L81 35H5Z'
    : compact
      ? 'M9 31L12 17L21 11H44Q51 11 62 22L74 24Q81 26 81 34H8Z'
      : 'M3 32L6 22L18 20Q29 11 39 11H50L66 21L79 23Q86 24 86 34H3Z';
  return (
    <Svg width={66} height={39} viewBox="0 0 90 48" accessible={false}>
      <Ellipse cx={45} cy={38} rx={42} ry={3} fill="#071A3D" opacity={0.12} />
      <Path d={body} fill={paint[id]} stroke="#19345B" strokeWidth={1} />
      <Path
        d={
          tall
            ? 'M11 12H26V20H11ZM29 12H43V20H29ZM46 12H48L60 20H46Z'
            : compact
              ? 'M16 21L23 14H35V21ZM38 14H44Q49 14 56 21H38Z'
              : 'M22 21Q32 14 39 14H40V21ZM43 14H50L60 21H43Z'
        }
        fill={id === 'black' ? '#94BBD7' : '#173452'}
      />
      <Path d="M11 25H71" stroke="#FFF" strokeWidth={1.4} opacity={0.62} />
      <Path d="M29 32H57" stroke="#091E3F" strokeWidth={2} opacity={0.38} />
      <Path d="M75 27H80" stroke="#FEF1B6" strokeWidth={3} />
      {[21, 67].map((cx) => (
        <Circle key={cx} cx={cx} cy={34} r={6} stroke="#11223C" strokeWidth={4} fill="#CAD9E7" />
      ))}
    </Svg>
  );
}
