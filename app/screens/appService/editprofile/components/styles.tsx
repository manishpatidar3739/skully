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
  secondContainer: {
    flex: 5.3,
    backgroundColor: colors.primaryThemeGradient,

  },
  headerContainer: {
    flex: 0.7,
    justifyContent: 'flex-end',
    paddingBottom: verticalScale(15),
    backgroundColor: colors.primaryThemeGradient,
  },
  bioMainStyle: {
    color: colors.blackCommonColor,
    height: verticalScale(95),
    paddingTop: verticalScale(15),
    paddingBottom: verticalScale(15),
    paddingRight: verticalScale(20),
    textAlignVertical: 'top'
  },
  imagepickerStyle: {
    alignItems: "center",
    justifyContent: "center",
    width: 100,
    height: 100,
    borderRadius: 90,
    backgroundColor: colors.secondaryGreyColor,
  },
  picker: {
    width: 100,
    height: 100,
    borderRadius: 90
  },
  imagePicker: {
    height: 30,
    width: 30,
    position: "absolute",
    right: 0,
    bottom: 5,
    backgroundColor: colors.commonGreyColor,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
  },
  image: {
    height: 15,
    width: 15,
    tintColor: colors.commonLightGreyColor,
  },
  image2: {
    tintColor: colors.commonLightGreyColor,
    width: 40,
    height: 40,
  },
  mobileMainContainer: {
    width: "100%",
    marginVertical: 4,
  },
  mobileNumberlabel: {
    color: colors.blackCommonColor,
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
    height: verticalScale(42),
    alignItems: 'center',
    justifyContent: 'center',
  },
  countryCodeText: {
    fontSize: verticalScale(14),
    color: colors.blackCommonColor,
    fontFamily: fonts.light
  },
  countryCodeDownArrow: {
    width: verticalScale(20),
    height: verticalScale(20)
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
    borderColor: colors.commonGreyColor,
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
  textInputMobileView: {
    flex: 1,
    flexDirection:'row',
    justifyContent:'space-between',
    paddingRight:verticalScale(10),
    alignItems:'center'
  },
  mobileNumberTextInput: {
    fontSize: verticalScale(15),
    color: colors.blackCommonColor,
    flexDirection: "row",
    alignItems: "center",
    fontFamily: fonts.light,
    paddingLeft: verticalScale(10),
    height: verticalScale(42),
    justifyContent: "center",
    marginTop: verticalScale(3),
  },
  searchMainContainer: {
    flexDirection: 'row',
    paddingHorizontal: verticalScale(20),
    alignItems: 'center',
    paddingTop: verticalScale(30),
  },
  OtpMainContainer: {
    paddingHorizontal: verticalScale(20),
    paddingTop: verticalScale(30),
    flex: 1,
  },
  modalContainer: {
    height: DimensionsScale.height,
    width: DimensionsScale.width,
    backgroundColor: colors.primaryThemeGradient,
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
  mobileContainLineView: {
    width: 1.2,
    height: '100%',
  },
  error: {
    fontSize: verticalScale(14),
    color: colors.commonRedColor,
    marginLeft: 7,
    marginTop: verticalScale(7),
    fontFamily: fonts.medium,
  },
  searchInputContainer: {
    fontSize: verticalScale(15),
    color: colors.darkGreyColor,
    flexDirection: "row",
    alignItems: "center",
    fontFamily: fonts.light,
    height: verticalScale(42)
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
  imagePickerContainer: {
    borderWidth: 1,
    borderColor: colors.blackCommonColor,
    height: verticalScale(130),
    width: verticalScale(130),
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center'
  },
  imageSelectedStyle: {
    height: verticalScale(110),
    width: verticalScale(110),
    borderRadius: 60
  },
  changePictureText: {
    color: colors.primaryRedColor,
    fontFamily: fonts.heavy,
    fontSize: verticalScale(14)
  },
  deletModalMainContainer: {
    height: Platform.OS == 'ios' ? '50%' : '65%',
    backgroundColor: colors.commonWhiteColor,
    borderRadius: verticalScale(10)
  },
  firstModalContainer: {
    flex: 0.5,
    padding: 20,
    alignItems: 'flex-end'
  },
  imageBackGroundStyle: {
    width: '100%',
    height: verticalScale(200),
    justifyContent: 'center',
    alignItems: 'center'
  },
  crossImageStyle: {
    width: verticalScale(18),
    height: verticalScale(18)
  },
  modalSecondContainer: {
    flex: 5.5,
    alignItems: 'center',
    paddingBottom: verticalScale(30)
  },
  deleteConfirmationText: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(16),
    width: '60%',
    textAlign: 'center',
    color:colors.blackCommonColor
  },
  mainImageView: {
    borderWidth: verticalScale(8),
    borderColor: colors.primaryThemeGradient,
    borderRadius: verticalScale(80)
  }
});

export default styles;
