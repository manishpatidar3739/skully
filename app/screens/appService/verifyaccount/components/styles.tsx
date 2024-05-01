import { Dimensions, StyleSheet } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { DimensionsScale } from "../../../../theme/Dimensions";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import { Platform } from "react-native";

export const windowWidth = Dimensions.get("window").width;
export const windowHeight = Dimensions.get("window").height;
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1
  },
  headerContainer: {
    flex: 0.7,
    justifyContent: 'flex-end',
    paddingBottom: verticalScale(15),
    backgroundColor: colors.primaryThemeGradient
  },
  secondContainer: {
    flex: 5.3,
    backgroundColor: colors.primaryThemeGradient,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: '10%',
    paddingBottom: '25%',
  },
  resendEmail: {
    color: colors.primaryRedColor,
    paddingVertical: 10,
    fontSize: verticalScale(13),
    fontFamily: fonts.heavy,
    textDecorationLine: 'underline'
  },
  verifyDescriptnText: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(18),
    color: colors.blackCommonColor
  }
});

export default styles;
