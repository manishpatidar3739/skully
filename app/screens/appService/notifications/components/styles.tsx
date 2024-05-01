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
  },
  pushnotificationText: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(16),
    color: colors.blackCommonColor
  },
});

export default styles;
