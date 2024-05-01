import { Dimensions, StyleSheet } from 'react-native';
import { verticalScale } from '../utils/scale';

export const windowHeight = Dimensions.get('window').height;
export const windowWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  textName: {
    fontSize: verticalScale(13),
    paddingTop: verticalScale(8),
    textTransform:'uppercase'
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
    paddingBottom: 2,
  },
  iconStyles: {
    width: verticalScale(27),
    height: verticalScale(27)
  }
});
export default styles;
