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
  modalContainer: {
    height: DimensionsScale.height * 0.9,
    width: DimensionsScale.width,
    backgroundColor: colors.commonWhiteColor,
    borderTopLeftRadius: verticalScale(20),
    borderTopRightRadius: verticalScale(20),
  },
  searchMainContainer: {
    flexDirection: 'row',
    paddingHorizontal: verticalScale(20),
    alignItems: 'center'
  },
  countryItemContainer: {
    paddingHorizontal: verticalScale(20),
    paddingTop: verticalScale(18)
  },
  countryNameText: {
    fontFamily: fonts.medium,
    fontSize: verticalScale(15)
  },
  searchImageStyle: {
    width: verticalScale(21),
    height: verticalScale(21),
    top: 5
  },
  searchIconContainer: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
    padding: verticalScale(20),
    marginTop: verticalScale(20)
  },
  searchInputContainer: {
    fontSize: verticalScale(15),
    color: colors.darkGreyColor,
    flexDirection: "row",
    alignItems: "center",
    fontFamily: fonts.medium,
    height: verticalScale(42)
  },
  mainModalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    backgroundColor: colors.secondaryThemeColor,
    alignItems: 'center',
    height: DimensionsScale.height / 1.1
  },
  mainView: {
    alignItems: 'center'
  },
  backIconStyle: {
    width: verticalScale(28),
    height: verticalScale(28)
  },
  minInterestLabel: {
    fontSize: verticalScale(14),
    color: colors.darkGreyColor,
    fontFamily: fonts.medium
  },
  Image: {
    width: "90%",
    height: 280,
    marginTop: verticalScale(40),
    marginBottom: verticalScale(150),
  },
  welcomeScreen: {
    flex: 1,
    alignItems: "center",
    width: "100%",
  },
  alreadySignInText: {
    color: colors.commonThemeColor,
    paddingVertical: 20,
    textDecorationLine: "underline",
    fontFamily: fonts.medium,
  },
  headerContainer: {
    flex: 0.4,
    justifyContent: "center",
    backgroundColor: colors.primaryThemeGradient
  },
  error: {
    fontSize: verticalScale(14),
    color: colors.commonRedColor,
    marginLeft: 7,
    marginTop: verticalScale(7),
    fontFamily: fonts.medium,
  },
  secondContainer: {
    flex: 5.6,
    width: "100%",
    alignItems: "center",
    backgroundColor: colors.primaryThemeGradient
  },
  mainContainList: {
    alignItems: "center",
    marginRight: verticalScale(15),
  },
  scrollContainer: {
    flex: 1,
    width: '100%',
    alignItems: "center",
    backgroundColor: colors.secondaryThemeColor,
    paddingBottom: verticalScale(30),
    paddingHorizontal: verticalScale(20),
    borderTopLeftRadius: verticalScale(20),
    borderTopRightRadius: verticalScale(20),
  },
  imageViewStyle: {
    width: DimensionsScale.width / 2.4,
    height: DimensionsScale.height / 4.8,
    marginBottom: verticalScale(10),
    backgroundColor: colors.darkGreyColor,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  itemTitleStyle: {
    fontSize: verticalScale(15),
    color: colors.commonWhiteColor,
    fontFamily: fonts.heavy,
    textTransform: 'capitalize',
    paddingBottom: verticalScale(20)
  },
  imageItemContainer: {
    flex: 4.8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'red'
  },
  crossIconStyle: {
    width: verticalScale(22),
    height: verticalScale(22),
  },
  crossIconView: {
    position: 'absolute',
    right: 10,
    zIndex: 999999,
    top: 10
  },
  mainImageStyle: {
    width: verticalScale(95),
    height: verticalScale(95),
  },
  continueButtonStyle: {
    flex: 0.8,
    width: '100%',
    justifyContent: 'center'
  },
  selectHatGridStyle: {
    marginTop: verticalScale(25),
    flex: 5.2
  },
  backIconContainer: {
    flexDirection: 'row',
    paddingVertical: verticalScale(20),
  },
  headerTextView: {
    flex: 3.5,
    justifyContent: 'center',
  },
  headerMainText: {
    fontSize: verticalScale(20),
    color: colors.commonWhiteColor,
    fontFamily: fonts.heavy,
    textTransform: 'capitalize'
  },
  headerImageView: {
    flex: 2.5,
  },
  selectHatText: {
    color: colors.commonWhiteColor,
    fontFamily: fonts.medium,
    fontSize: verticalScale(15),
    paddingTop: verticalScale(10),
    textAlign: 'left',
    width: '100%',
  },
  selectHatBackView: {
    flex: 2.2,
    justifyContent: 'center',
  },
  selectHatView: {
    flex: 3.8,
    justifyContent: 'center',
  },

  mobileMainContainer: {
    width: "100%",
    marginVertical: 4,
  },
  mobileNumberlabel: {
    color: colors.commonWhiteColor,
    paddingVertical: verticalScale(8),
    fontFamily: fonts.medium,
    fontSize: verticalScale(15)
  },
  mainMobileContain: {
    flexDirection: 'row',
    borderWidth: 1.3,
    borderRadius: verticalScale(6),
    paddingLeft: verticalScale(10),
  },
  mobileCodeView: {
    // flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countryCodeText: {
    fontSize: verticalScale(15),
    color: colors.darkGreyColor,
    fontFamily: fonts.light
  },
  countryCodeDownArrow: {
    width: verticalScale(20),
    height: verticalScale(20)
  },
  mobileContainLineView: {
    width: 1.2,
    height: '100%',
  },
  textInputMobileView: {
    flex: 1,
    justifyContent: 'center'
  },
  mobileNumberTextInput: {
    fontSize: verticalScale(15),
    color: colors.darkGreyColor,
    flexDirection: "row",
    fontFamily: fonts.light,
    paddingLeft: verticalScale(10),
    height: verticalScale(42),
    justifyContent: "center",
    marginTop: verticalScale(3),
  },
  modalizeStyle: {
    height: DimensionsScale.height * 0.9,
    bottom: 0,
    position: 'absolute',
    backgroundColor: 'transparent'
  },
  modalMainStyle: {
    backgroundColor: 'transparent',
    height: DimensionsScale.height * 0.9,
  },
  mainInputContainer: {
    borderColor: colors.darkGreyColor,
    width: '100%',
    alignSelf: 'center',
  },
  rightIconStylesInput: {
    top: verticalScale(7),
    height: verticalScale(15),
    width: verticalScale(15),
  },
  borderStyles: {
    width: '100%',
    height: 1,
    marginHorizontal: verticalScale(15),
    alignSelf: 'center',
    marginVertical: verticalScale(10)
  },
});

export default styles;
