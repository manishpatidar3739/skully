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
    flex: 3.5,
    justifyContent: 'center'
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
    flex: 1.5
  },
  descriptionTextStyle: {
    color: colors.commonWhiteColor,
    fontSize: verticalScale(13),
    fontFamily: fonts.normal,
    textAlign: 'center',
    paddingVertical: verticalScale(20),
    paddingTop: verticalScale(5)
  }
});

export default styles;
