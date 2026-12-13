import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface Props {
  width?: number;
  height?: number;
  color?: string;
}

const GlobeIcon: React.FC<Props> = ({ width = 24, height = 24, color = '#FFFFFF' }) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <Path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
      <Path d="M12 2a10 10 0 0 0 0 20"/>
      <Path d="M2 12h20"/>
    </Svg>
  );
};

export default GlobeIcon;