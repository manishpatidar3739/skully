import { Dimensions, StyleSheet } from "react-native";
import { Platform } from "react-native";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";
import { DimensionsScale } from "../../../../theme/Dimensions";

export const windowWidth = Dimensions.get("window").width;
export const windowHeight = Dimensions.get("window").height;
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  firstContainerStyle: {
    flex: 0.6,
    justifyContent: 'flex-end',
    backgroundColor: colors.primaryThemeGradient
  },
  secondContainer: {
    flex: 5.4,
    paddingTop: verticalScale(20),
    alignItems: 'center',
    backgroundColor: colors.primaryThemeGradient
  },
  listContain: {
    margin: verticalScale(5),
    marginBottom: 0,
  },
  imageMainContain: {
    height: DimensionsScale.width * 0.3 - verticalScale(10),

  },
  mainHatImageStyle: {
    width: DimensionsScale.width * 0.3 - 10,
    height: DimensionsScale.width * 0.3 - 10,
    borderRadius: verticalScale(8),
  },
  likeIconStyle: {
    width: verticalScale(22),
    height: verticalScale(22),
  },
  contentMainTitle: {
    fontSize: verticalScale(13),
    color: colors.blackCommonColor,
    fontFamily: fonts.light,
    lineHeight: 20,
    paddingTop: verticalScale(5),
    textTransform: 'capitalize',
    width: verticalScale(100),
  },
  hatPriceStyle: {
    fontSize: verticalScale(13),
    color: colors.blackCommonColor,
    fontFamily: fonts.heavy
  },
  touchlikeIconStyle: {
    width: verticalScale(30),
    height: verticalScale(30),
    position: 'absolute',
    right: 0,
    top: 10
  },
  borderStyles: {
    width: '95%',
    height: 1.5,
    alignSelf: 'center',
    marginVertical: verticalScale(10)
  },
  mainCartItemContainer: {
    marginVertical: verticalScale(5),
    backgroundColor: colors.commonWhiteColor,
    borderRadius: verticalScale(6),
    elevation: 5,
    shadowColor: colors.primaryRedColor, // Shadow color
    shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
    shadowOpacity: 0.1, // Shadow opacity (0-1)
    shadowRadius: 4, // Shadow radius
    marginHorizontal: verticalScale(20),
  },
  userProfileContainer: {
    flexDirection: 'row',
    padding: verticalScale(10)
  },
  userProfileStyle: {
    width: verticalScale(45),
    height: verticalScale(45),
    borderRadius: verticalScale(80)
  },
  mainProfileFirstContain: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '85%'
  },
  userNameContainer: {
    paddingLeft: verticalScale(10)
  },
  userNameTextStyle: {
    fontFamily: fonts.heavy,
    color: colors.blackCommonColor,
    fontSize: verticalScale(15),
    textTransform: 'capitalize'
  },
  starRatingStyle: {
    width: verticalScale(18),
    height: verticalScale(18),
    marginVertical: verticalScale(3),
  },
  itemTextStyle: {
    fontFamily: fonts.light,
    color: colors.blackCommonColor,
    fontSize: verticalScale(12)
  },
  priceMainContainer: {
    alignItems: 'flex-end'
  },
  mainHatTextStyle: {
    fontFamily: fonts.heavy,
    color: colors.greenLabelColor,
    fontSize: verticalScale(16)
  },
  shippingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(5)
  },
  shippingTextStyle: {
    fontFamily: fonts.light,
    color: colors.inputLabelColor,
    fontSize: verticalScale(13)
  },
  editRemoveMainContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: verticalScale(10),
    paddingVertical: verticalScale(10)
  },
  editRemoveView: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  editTextStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(13),
    textDecorationLine: 'underline',
    color: colors.blackCommonColor
  },
  lineStyle: {
    color: colors.darkGreyColor,
    fontSize: verticalScale(18),
    opacity: 0.4
  },
  checkoutView: {
    backgroundColor: colors.primaryButtonColor,
    width: '35%',
    height: verticalScale(35),
    borderRadius: verticalScale(6),
    alignItems: 'center',
    justifyContent: 'center'
  },
  checkoutTextStyle: {
    fontSize: verticalScale(12),
    color: colors.commonWhiteColor,
    fontFamily: fonts.heavy
  },
  uploadSquareContainer: {
    width: DimensionsScale.width * 0.3 - 10,
    height: DimensionsScale.width * 0.3 - 10,
    borderRadius: verticalScale(8),
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.inputLabelColor,
    borderTopColor: colors.inputLabelColor,
    alignItems: 'center',
    justifyContent: 'center',
    top: verticalScale(5),
    marginLeft: verticalScale(5),
  },
  dropdownContainer: {
    paddingHorizontal: 20,
    paddingVertical: verticalScale(5)
  },
  mainMenuModalView: {
    width: verticalScale(90),
    backgroundColor: '#F6F7F8',
    position: 'absolute',
    bottom: 30,
  },
  menuOptionItem: {
    paddingVertical: verticalScale(15),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.3,
    height: verticalScale(40),
    zIndex: 9999
  },
  menuOptionText: {
    fontFamily: fonts.light,
    color: colors.blackCommonColor,
    fontSize: verticalScale(10)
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
    color: colors.blackCommonColor,
  },
  dropDownArrow: {
    width: verticalScale(7),
    height: verticalScale(7),
    left: 3
  },
});

export default styles;
