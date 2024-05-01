import { Dimensions, StyleSheet } from "react-native";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";
import { DimensionsScale } from "../../../../theme/Dimensions";

export const windowWidth = Dimensions.get("window").width;
export const windowHeight = Dimensions.get("window").height;
const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  imageStyle: {
    width: verticalScale(220),
    height: verticalScale(220)
  },
  Image: {
    width: DimensionsScale.width * 0.8,
    height: DimensionsScale.height * 0.3,
    backgroundColor: colors.commonLightGreyColor,
    justifyContent: 'center',
    alignItems: 'center'
  },
  signUpContain: {
    flex: 1,
    backgroundColor: colors.secondaryThemeColor,
  },
  orLineStyle: {
    color: colors.darkGreyColor,
    paddingVertical: 10,
    fontFamily: fonts.medium
  },
  alreadySignInText: {
    color: colors.commonWhiteColor,
    paddingVertical: 10,
    fontSize: verticalScale(17),
    fontFamily: fonts.medium
  },
  headerContainer: {
    flex: 1,
    paddingTop: verticalScale(20),
    justifyContent: "flex-end",
    alignItems: 'center',
    backgroundColor: colors.primaryThemeGradient
  },
  secondContainer: {
    flex: 5,
    paddingHorizontal: verticalScale(20),
    alignItems: "center",
    borderTopLeftRadius: verticalScale(20),
    borderTopRightRadius: verticalScale(20),
    backgroundColor: colors.secondaryThemeColor,
    paddingTop: verticalScale(20)
  },
});

export default styles;
