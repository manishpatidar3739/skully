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
    tintColor: colors.secondaryGreyColor,
    width: verticalScale(140),
    height: verticalScale(140)
  },
  Image: {
    width: DimensionsScale.width * 0.8,
    height: DimensionsScale.height * 0.3,
  },
  signUpContain: {
    flex: 1,
    backgroundColor: colors.secondaryThemeColor
  },
  scrollContainer: {
    flex: 1,
    width: '100%',
    alignItems: "center",
    backgroundColor: 'green',
  },
  alreadySignInText: {
    color: colors.commonThemeColor,
    paddingVertical: 10,
    textDecorationLine: "underline",
    fontFamily: fonts.medium,
  },
  headerContainer: {
    flex: 0.4,
    backgroundColor: colors.primaryThemeGradient
  },
  secondContainer: {
    flex: 5.6,
    width: "100%",
    alignItems: "center",
    backgroundColor: colors.secondaryThemeColor,
    paddingHorizontal: verticalScale(35)
  },
  backIconContainer: {
    flexDirection: 'row',
    paddingVertical: verticalScale(20)
  },
  headerTextView: {
    flex: 3.5,
    justifyContent: 'center'
  },
  backIconStyle: {
    width: verticalScale(35),
    height: verticalScale(35)
  },
  headerMainText: {
    fontSize: verticalScale(23),
    color: colors.commonWhiteColor,
    fontFamily: fonts.medium
  },
  headerImageView: {
    flex: 1.5
  },
});

export default styles;
