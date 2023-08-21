import { Platform } from "react-native";

export const fonts = {
  // light: 'Roboto-Thin',
  // normal: 'Roboto-Regular',
  // medium:'Roboto-Medium',
  // heavy: 'Roboto-Bold',

  light: 'DIN',
  normal: 'Roboto-Regular',
  medium:'DIN-Medium',
  heavy: Platform.OS == 'ios' ? 'DINBold' : 'DIN-Bold',
};
