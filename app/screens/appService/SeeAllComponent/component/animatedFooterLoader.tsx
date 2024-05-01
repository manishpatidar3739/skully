import React from 'react';
import { View } from 'react-native';
import AnimatedLottieView from 'lottie-react-native';
import { DimensionsScale } from '../../../../theme/Dimensions';
import { IMAGE_GRID_LOADER } from '../../../../theme/lottiejson';
import { verticalScale } from '../../../../utils/scale';

const AnimatedFooterLoader = ({ width = 120, height = 120 }) => {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center',height:verticalScale(80), width: DimensionsScale.width }}>
      <AnimatedLottieView
        style={{ width: width, height: height,right:'3%' }}
        source={IMAGE_GRID_LOADER}
        autoPlay
        loop
      />
    </View>
  );
};

export default AnimatedFooterLoader;
