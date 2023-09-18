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
  error: {
    fontSize: verticalScale(15),
    color: colors.commonRedColor,
    textAlign:'center',
    fontFamily: fonts.medium,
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
  otpContainer: {
    marginHorizontal: '25%'
  },
  alreadySignInText: {
    color: colors.commonWhiteColor,
    paddingVertical: 10,
    fontSize: verticalScale(15),
  },
});

export default styles;
