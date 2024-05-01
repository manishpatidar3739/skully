import { Dimensions, StyleSheet } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import { DimensionsScale } from "../../../../theme/Dimensions";

export const windowWidth = Dimensions.get("window").width;
export const windowHeight = Dimensions.get("window").height;
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1
  },
  headerContainer: {
    flex: 0.7,
    justifyContent: 'flex-end',
    paddingBottom: verticalScale(15),
    backgroundColor: colors.primaryThemeGradient
  },
  secondContainer: {
    flex: 5.3,
    backgroundColor: colors.primaryThemeGradient,
  },
  imageSliderContainer: {
    height: DimensionsScale.width,
    width: DimensionsScale.width
  },
  overlay: {
    position: 'absolute',
    right: 0,
    bottom: verticalScale(0),
    left: 0,
  },
  priceDetailTextStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(13),
    color: colors.blackCommonColor
  },
  container: {
    height: DimensionsScale.width,
    width: DimensionsScale.width,
    backgroundColor: colors.secondaryThemeColor
  },
  contentTxt: {
    fontSize: verticalScale(18),
    color: colors.commonWhiteColor,
    fontFamily: fonts.heavy,
  },
  contentTxt2: {
    fontSize: verticalScale(15),
    color: colors.commonWhiteColor,
    fontFamily: fonts.light,
  },
  indicatorContainer: {
    height: 10,
    width: '100%',
    position: 'absolute',
    flexDirection: 'row',
    bottom: verticalScale(20),
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  heartContainer: {
    height: 10,
    width: '100%',
    position: 'absolute',
    flexDirection: 'row',
    top: verticalScale(20),
    right: verticalScale(10),
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  gradientContainer: {
    width: '100%',
  },
  borderStyles: {
    width: '100%',
    height: 1.5,
    marginVertical: verticalScale(10)
  },
  likeImageStyle: {
    width: verticalScale(33),
    height: verticalScale(33)
  },
  currentIndexView: {
    width: '10%',
    height: verticalScale(30),
    borderRadius: verticalScale(20),
    backgroundColor: colors.commonWhiteColor,
    alignItems: 'center',
    opacity: 0.7,
    justifyContent: 'center'
  },
  currentIndexLabel: {
    fontFamily: fonts.light,
    fontSize: verticalScale(14),
    color: colors.blackCommonColor
  },
  mainContentContainer: {
    paddingHorizontal: verticalScale(20)
  },
  priceNameView: {
    flexDirection: 'row',
    paddingVertical: verticalScale(15),
    justifyContent: 'space-between'
  },
  capNameText: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(20),
    color: colors.blackCommonColor,
    textTransform: 'capitalize'
  },
  sizeTextStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(13),
    color: colors.blackCommonColor,
    textTransform: 'capitalize'

  },
  largeTextStyle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(14),
    color: colors.blackCommonColor,
    textTransform: 'capitalize'
  },
  descrptionStyles: {
    fontFamily: fonts.light,
    fontSize: verticalScale(14),
    color: colors.blackCommonColor,
    textAlign: 'center',
    lineHeight: verticalScale(19)
  },
  sizeViewContainer: {
    flex: 3,
    paddingVertical: verticalScale(10)
  },
  capMainContentContain: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  buttonStyle: {
    paddingHorizontal: 20,
    width: '70%',
    alignSelf: 'center',
    marginVertical: verticalScale(20)
  },

  modalMainContainer: {
    height: verticalScale(390),
    backgroundColor: colors.commonWhiteColor,
  },
  firstModalContainer: {
    flex: 0.2,
    padding: 20,
    alignItems: 'flex-end',
  },
  crossImageStyle: {
    width: verticalScale(18),
    height: verticalScale(18)
  },
  modalSecondContainer: {
    flex: 5.8,
    alignItems: 'center',
    paddingBottom: verticalScale(30)
  },
  confirmationText: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(16),
    width: '60%',
    textAlign: 'center',
    color: colors.blackCommonColor,
    paddingBottom: verticalScale(15)
  },
  dropdownContainer: {
    paddingHorizontal: 20,
    width: verticalScale(250),
    paddingVertical: verticalScale(5)
  },
  rocketImageStyle: {
    width: verticalScale(55),
    height: verticalScale(55)
  },
  bestShippingText: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(16),
    color: colors.blackCommonColor,
    paddingTop: 10
  },
  shppingDecription: {
    fontFamily: fonts.light,
    fontSize: verticalScale(14),
    color: colors.blackCommonColor,
    textAlign: 'center', paddingVertical: 10
  },
  dontShowAgainText: {
    fontFamily: fonts.light,
    fontSize: verticalScale(14),
    color: colors.primaryRedColor,
    textDecorationLine: 'underline', marginTop: 20
  },
  statusTextViewStyle: {
    backgroundColor: '#FDA9A9', 
    width:verticalScale(108),
    height:verticalScale(40), 
    borderRadius: verticalScale(20),
    justifyContent:'center',
    alignItems:'center' 
  },
  statusTextStyle: {
    fontFamily: fonts.heavy, 
    color: '#D92D2D', 
    fontSize: verticalScale(15),
    textTransform:'capitalize'
  },
});

export default styles;
