import { Dimensions, StyleSheet } from 'react-native';
import { verticalScale } from '../utils/scale';
import { fonts } from '../theme/Fonts';

export const windowHeight = Dimensions.get('window').height;
export const windowWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  textName: {
    fontSize: verticalScale(14),
    paddingTop: verticalScale(8),
    fontFamily: fonts.normal
  },
  splashcontainer: {
    width: verticalScale(210),
    height: verticalScale(210),
    alignSelf:'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabBarContain: {
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 10,
  },
  iconStyles: {
    width: verticalScale(27),
    height: verticalScale(27)
  }
});
export default styles;
