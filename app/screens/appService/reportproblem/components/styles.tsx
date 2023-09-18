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
  },
  headerContainer: {
    flex: 0.4,
    alignItems: 'center',
    backgroundColor: colors.primaryThemeGradient
  },
  secondContainer: {
    flex: 5.6,
    width: "100%",
    alignItems: "center",
    paddingHorizontal: verticalScale(20),
    borderTopRightRadius: verticalScale(20),
    borderTopLeftRadius: verticalScale(20),
    backgroundColor: colors.secondaryThemeColor

  },
  backIconContainer: {
    flexDirection: 'row',
    paddingVertical: verticalScale(20)
  },
  headerTextView: {
    flex: 4.3,
    justifyContent: 'center',
  },
  backIconStyle: {
    width: verticalScale(28),
    height: verticalScale(28)
  },
  headerMainText: {
    fontSize: verticalScale(20),
    color: colors.commonWhiteColor,
    fontFamily: fonts.heavy,
    textTransform:'capitalize'
  },
  headerImageView: {
    flex: 1.7,
  },
  forgotPasswordStyle: {
    color: colors.commonWhiteColor,
    paddingVertical: 10,
    fontSize: verticalScale(17),
    fontFamily: fonts.heavy, 
    textDecorationLine: 'underline'
  },
  mainInputContainer: {
    borderColor: colors.darkGreyColor,
    borderWidth: 1.3,
    bottom: verticalScale(10),
    height: verticalScale(213),
    backgroundColor: colors.commonWhiteColor,
    paddingTop: verticalScale(15)
  },
});

export default styles;
