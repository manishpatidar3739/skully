import { Dimensions, Platform, StyleSheet } from "react-native";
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
    flex: 0.8,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingBottom: verticalScale(15),
    paddingHorizontal: verticalScale(20),
    flexDirection: 'row',
    backgroundColor: colors.primaryThemeGradient
  },
  secondContainer: {
    flex: 5.2,
    backgroundColor: colors.primaryThemeGradient,
    paddingHorizontal: verticalScale(20)
  },
  imageSliderContainer: {
    height: verticalScale(350),
    width: DimensionsScale.width
  },
  overlay: {
    position: 'absolute',
    right: 0,
    bottom: verticalScale(0),
    left: 0,
  },
  container: {
    height: verticalScale(350),
    width: DimensionsScale.width,
    backgroundColor: colors.secondaryThemeColor,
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
    height: 30,
    width: '100%',
    position: 'absolute',
    flexDirection: 'row',
    bottom: verticalScale(10),
    alignItems: 'flex-end',
    justifyContent: 'center',
    right: verticalScale(20)
  },
  heartContainer: {
    height: 10,
    width: '100%',
    position: 'absolute',
    flexDirection: 'row',
    top: verticalScale(20),
    right: verticalScale(50),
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
    paddingHorizontal: verticalScale(0)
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
    color: colors.blackCommonColor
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
    width: '48%',
    alignSelf: 'center',
    height: verticalScale(52)
  },
  mainBackIconView: {
    flex: 0.5,
    height: '50%',
    justifyContent: 'center'
  },
  backIconStyle: {
    height: verticalScale(28),
    width: verticalScale(28),
  },
  middleContainer: {
    flexDirection: 'row',
    flex: 4.5,
    alignItems: 'center',
    paddingLeft: verticalScale(10)
  },
  userImageStyle: {
    width: verticalScale(50),
    height: verticalScale(50),
    borderRadius: verticalScale(80)
  },
  userViewStyle: {
    paddingLeft: verticalScale(10)
  },
  userNameStyle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(15),
    color: colors.blackCommonColor,
    textTransform: 'capitalize',
  },
  starRatingStyle: {
    width: verticalScale(16),
    height: verticalScale(16)
  },
  cartItemCountContainer: {
    position: "absolute",
    right: -10,
    top: 5,
    borderRadius: 40,
    width: DimensionsScale.width * 0.061,
    height: DimensionsScale.width * 0.061,
    backgroundColor: colors.primaryRedColor,
    alignItems: 'center',
    justifyContent: 'center'
  },
  countTextStyle: {
    color: colors.commonWhiteColor,
    fontFamily: fonts.light,
    fontSize: verticalScale(11)
  },
  sellerInfoView: {
    flex: 0.7,
    alignItems: 'flex-end',
    height: '50%',
    justifyContent: 'center',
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
  addToCartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: verticalScale(30)
  },
  sellerProfileButton: {
    width: verticalScale(120),
    height: verticalScale(45),
    marginLeft: verticalScale(10)
  },
  contactSellerButton: {
    width: verticalScale(120),
    height: verticalScale(45)
  },
  contactSellerButtonText: {
    fontSize: verticalScale(12)
  },
  sellerModalMainContainer: {
    height: Platform.OS == 'ios' ? '95%' : '98%',
    backgroundColor: colors.secondaryThemeColor,
    borderTopLeftRadius: verticalScale(10),
    borderTopRightRadius: verticalScale(10),
    justifyContent: 'flex-end'
  },
  firstModalContainer: {
    flex: 0.2,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: verticalScale(20),
  },
  sellerInfoDescription: {
    fontFamily: fonts.light,
    color: colors.commonWhiteColor,
    fontSize: verticalScale(15)
  },
  infoImageStyle: {
    width: verticalScale(25),
    height: verticalScale(25)
  },
  modalContain: {
    justifyContent: 'flex-end',
    height: '100%',
    backgroundColor: colors.primaryThemeGradient
  },
});

export default styles;
