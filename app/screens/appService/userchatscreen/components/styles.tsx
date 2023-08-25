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
  firstContainerStyle: {
    flex: 0.9,
    justifyContent: 'flex-end',
    paddingHorizontal: verticalScale(20),
    flexDirection: 'row',
    backgroundColor: colors.primaryThemeGradient,
  },
  secondContainer: {
    flex: 5.1,
    paddingHorizontal: verticalScale(20),
    backgroundColor: colors.primaryThemeGradient,
  },
});

export default styles;
