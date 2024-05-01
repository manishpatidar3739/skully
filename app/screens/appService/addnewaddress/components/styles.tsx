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
  backIconStyle: {
    width: verticalScale(28),
    height: verticalScale(28)
  },
  addNewAddressContain: {
    flex: 1,
    alignItems: "center",
    width: "100%",
  },
  headerContainer: {
    flex: 0.4,
    justifyContent: "center",
    backgroundColor: colors.primaryThemeGradient
  },
  secondContainer: {
    flex: 5.6,
    width: "100%",
    backgroundColor: colors.secondaryThemeColor,
    borderTopLeftRadius: verticalScale(20),
    borderTopRightRadius: verticalScale(20),
  },
  scrollContainer: {
    flex: 1,
    width: '100%',
    paddingBottom: verticalScale(30),
    paddingHorizontal: verticalScale(20),
  },
  backIconContainer: {
    flexDirection: 'row',
    paddingVertical: verticalScale(20),
  },
  headerTextView: {
    flex: 4.2,
    justifyContent: 'center',
  },
  headerMainText: {
    fontSize: verticalScale(20),
    color: colors.commonWhiteColor,
    fontFamily: fonts.heavy,
    textTransform: 'capitalize'
  },
  defaultAddressView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: verticalScale(10)
  },
  checkedImage: {
    width: verticalScale(24),
    height: verticalScale(24)
  },
  defaultAddressText: {
    color: colors.commonWhiteColor,
    fontFamily: fonts.heavy,
    left: 5
  },
  mainLocationView: {
    flex: 3,
    bottom: verticalScale(2),
  },
  useMyLocationText: {
    color: colors.commonWhiteColor,
    paddingVertical: verticalScale(8),
    fontFamily: fonts.medium,
    fontSize: verticalScale(15)
  },
  useMyLocationTextStyle: {
    color: colors.blackCommonColor,
    fontFamily: fonts.heavy,
    fontSize: verticalScale(13)
  },
  headerImageView: {
    flex: 1.8,
  },
  borderStyles: {
    width: '100%',
    height: 1,
    marginHorizontal: verticalScale(15),
    alignSelf: 'center',
    marginVertical: verticalScale(10)
  },
  pinCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  useMyLocationContain: {
    backgroundColor: colors.commonWhiteColor,
    height: verticalScale(45),
    borderWidth: 1.3,
    borderRadius: verticalScale(6),
    paddingLeft: verticalScale(20),
    width: '95%',
    flexDirection: 'row',
    alignItems: 'center'
  },
  locationPointImge: {
    width: verticalScale(20),
    height: verticalScale(20),
    right: 5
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
  error: {
    fontSize: verticalScale(14),
    color: colors.commonRedColor,
    marginLeft: 7,
    marginTop: verticalScale(7),
    fontFamily: fonts.medium,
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
  searchImageStyle: {
    width: verticalScale(21),
    height: verticalScale(21),
    top: 5
  },
  searchInputContainer: {
    fontSize: verticalScale(15),
    color: colors.darkGreyColor,
    flexDirection: "row",
    alignItems: "center",
    fontFamily: fonts.medium,
    height: verticalScale(42)
  },
  searchIconContainer: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
    padding: verticalScale(20),
    marginTop: verticalScale(20)
  },
  rightIconStylesInput: {
    top: verticalScale(7),
    height: verticalScale(15),
    width: verticalScale(15),
  },
  mainInputContainer: {
    borderColor: colors.darkGreyColor,
    width: '100%',
    alignSelf: 'center',
  },
  modalContainer: {
    height: DimensionsScale.height,
    width: DimensionsScale.width,
    backgroundColor: colors.primaryThemeGradient,
  },
  searchMainContainer: {
    flexDirection: 'row',
    paddingHorizontal: verticalScale(20),
    alignItems: 'center',
    paddingTop: verticalScale(30)
  },
  countryItemContainer: {
    paddingHorizontal: verticalScale(20),
    paddingTop: verticalScale(18),
  },
  countryNameText: {
    fontFamily: fonts.medium,
    fontSize: verticalScale(15),
    color: colors.blackCommonColor
  },
});

export default styles;
