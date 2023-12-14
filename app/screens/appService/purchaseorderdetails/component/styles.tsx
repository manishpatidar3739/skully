import { Dimensions, Platform, StyleSheet } from "react-native";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import { DimensionsScale } from "../../../../theme/Dimensions";
import { fonts } from "../../../../theme/Fonts";

export const windowWidth = Dimensions.get("window").width;
export const windowHeight = Dimensions.get("window").height;
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1
  },
  firstContainerStyle: {
    flex: 0.6,
    justifyContent: 'flex-end',
    backgroundColor: colors.primaryThemeGradient,
  },
  secondContainer: {
    flex: 5.4,
    backgroundColor: colors.primaryThemeGradient,
    paddingTop: verticalScale(20),
  },
  mainHatImageStyle: {
    width: DimensionsScale.width * 0.3 - 10,
    height: DimensionsScale.width * 0.3 - 10,
    borderRadius: verticalScale(8),
  },
  container: {
    height: verticalScale(155),
    width: '100%',
  },
  listDataView: {
    height: verticalScale(175),
    width: DimensionsScale.width,
    alignSelf: 'center',
    flexDirection: 'row',
    marginBottom: verticalScale(10),
    borderRadius: verticalScale(6),
    paddingHorizontal: verticalScale(20),
    justifyContent: 'center',
    paddingVertical: verticalScale(5),
  },
  touchlikeIconStyle: {
    width: verticalScale(30),
    height: verticalScale(30),
    position: 'absolute',
    right: 0,
    top: 0
  },
  indicatorContainer: {
    height: 10,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: verticalScale(10),
  },
  mainListHatImageStyle: {
    width: DimensionsScale.width * 0.3 - 20,
    height: DimensionsScale.width * 0.3 - 20,
    borderRadius: verticalScale(8)
  },
  priceTextStyle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(14),
    paddingVertical: verticalScale(9),
    color: colors.greenLabelColor
  },
  likeUnLikeImage: {
    width: verticalScale(22),
    height: verticalScale(22),
    position: 'absolute',
    right: 5,
    top: 5
  },
  contentSecondData: {
    width: '70%',
    height: DimensionsScale.width * 0.3,
    paddingLeft: verticalScale(10),
  },
  contentTitle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(15),
    color: colors.blackCommonColor,
    textTransform: 'capitalize'
  },
  contentDescription: {
    fontFamily: fonts.light,
    fontSize: verticalScale(10),
    color: colors.blackCommonColor
  },
  sizeViewContainer: {
  },
  sizeTextStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(11),
    color: colors.blackCommonColor
  },
  largeTextStyle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(11),
    color: colors.blackCommonColor,
    textTransform: 'capitalize'
  },
  sliderContainer: {
    backgroundColor: colors.commonWhiteColor,
    marginTop: verticalScale(20),
    height: verticalScale(120),
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: verticalScale(10),
    alignItems: 'center',
    borderRadius: verticalScale(6),
    elevation: 5,
    shadowColor: colors.primaryRedColor, // Shadow color
    shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
    shadowOpacity: 0.1, // Shadow opacity (0-1)
    shadowRadius: 4, // Shadow radius
  },
  borderStyles: {
    width: '90%',
    height: 1.2,
    marginHorizontal: verticalScale(20),
    marginVertical: verticalScale(20),
    marginTop: 10,
    top: 10
  },
  priceDetailContainer: {
    backgroundColor: colors.commonWhiteColor,
    marginTop: verticalScale(20),
    paddingHorizontal: verticalScale(15),
    paddingVertical: verticalScale(10),
    marginHorizontal: verticalScale(20),
    borderRadius: verticalScale(6),
    elevation: 5,
    shadowColor: colors.primaryRedColor, // Shadow color
    shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
    shadowOpacity: 0.1, // Shadow opacity (0-1)
    shadowRadius: 4, // Shadow radius
  },
  priceDetailSecondContainer: {
    flexDirection: 'row',
    paddingVertical: verticalScale(10),
    justifyContent: 'space-between'
  },
  priceDetailTextStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(13),
    color: colors.blackCommonColor
  },
  priceDetailHeadingView: {
    paddingHorizontal: verticalScale(20),
    paddingTop: verticalScale(10),
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  priceDetailHeadingText: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(16),
    color: colors.blackCommonColor
  },
  deliveryChargesContain: {
    flexDirection: 'row',
    paddingVertical: verticalScale(10),
    paddingTop: 0,
    justifyContent: 'space-between'
  },
  lineStyles: {
    width: '100%',
    alignSelf: 'center',
    marginVertical: verticalScale(10),
    height: 1
  },
  shipsToView: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  changeTextStyle: {
    fontFamily: fonts.light,
    color: colors.primaryRedColor
  },
  changeIconStyle: {
    width: verticalScale(14),
    height: verticalScale(14),
    tintColor: colors.primaryRedColor
  },
  mainPaymentSettingContainer: {
    backgroundColor: colors.commonWhiteColor,
    borderRadius: verticalScale(6),
    marginHorizontal: verticalScale(20),
    elevation: 5,
    shadowColor: colors.primaryRedColor, // Shadow color
    shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
    shadowOpacity: 0.1, // Shadow opacity (0-1)
    shadowRadius: 4, // Shadow radius
    marginTop: verticalScale(20),
    paddingHorizontal: verticalScale(10),
    paddingVertical: verticalScale(10),
  },
  bankAccountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(5)
  },
  bankAccountImageContain: {
    flex: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankAccountTextStyle: {
    paddingLeft: verticalScale(10),
    fontFamily: fonts.heavy,
    fontSize: verticalScale(14),
    color: colors.blackCommonColor
  },
  bankAccountimageStyle: {
    width: verticalScale(25),
    height: verticalScale(25)
  },
  rightArrowContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIconStyle: {
    width: verticalScale(18),
    height: verticalScale(18)
  },

  boxContainer: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: verticalScale(20)
  },
  starRatingStyle: {
    width: verticalScale(16),
    height: verticalScale(16)
  },
  userNameTextStyle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(14),
    color: colors.blackCommonColor,
    width: verticalScale(120),
    textTransform: 'capitalize'
  },
  chatTextStyle: {
    fontSize: verticalScale(14),
    color: colors.blackCommonColor,
    fontFamily: fonts.light
  },
  chatButtonStyle: {
    borderRadius: verticalScale(6),
    borderWidth: 0.5,
    borderColor: colors.blackCommonColor,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: verticalScale(15),
    height: verticalScale(40)
  },
  skeletonStyle: {
    width: '90%',
    height: verticalScale(120),
    marginVertical: verticalScale(20),
    marginHorizontal: verticalScale(20),
    alignSelf: 'center'
  },
  buttonContainer: {
    flex: 3,
    marginVertical: verticalScale(10)
  },
  buttonStyle: {
    paddingHorizontal: 20,
    width: '96%',
  },
  userImageStyle: {
    width: verticalScale(48),
    height: verticalScale(48),
    borderRadius: verticalScale(40)
  },
  purcehaseByView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(20),
    backgroundColor: colors.commonWhiteColor,
    marginTop: verticalScale(20),
    paddingHorizontal: verticalScale(15),
    borderRadius: verticalScale(6),
    elevation: 5,
    shadowColor: colors.primaryRedColor, // Shadow color
    shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
    shadowOpacity: 0.1, // Shadow opacity (0-1)
    shadowRadius: 4, // Shadow radius
  },
  dropdownMainStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.2,
    borderColor: '#CDCDCD',
    borderRadius: verticalScale(4),
    paddingHorizontal: verticalScale(5),
    height: verticalScale(20),
    flexDirection: 'row'
  },
  qtyTextStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(11),
    color: colors.blackCommonColor
  },
  dropDownArrow: {
    width: verticalScale(7),
    height: verticalScale(7),
    left: 3
  },
  invoiceTextStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(13),
    color: colors.primaryRedColor
  }

});

export default styles;
