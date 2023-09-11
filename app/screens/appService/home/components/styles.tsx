import { Dimensions, StyleSheet } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import { Platform } from "react-native";
import { DimensionsScale } from "../../../../theme/Dimensions";
export const windowWidth = Dimensions.get("window").width;
export const windowHeight = Dimensions.get("window").height;

const styles = StyleSheet.create({
  homeContain: {
    flex: 1
  },
  headerFirstContainer: {
    flex: 5.4,
    justifyContent: 'center'
  },
  mainHeaderContainer: {
    flex: 0.6,
    justifyContent: 'flex-end',
    backgroundColor: colors.primaryThemeGradient,
    paddingHorizontal: verticalScale(10),
    paddingBottom:verticalScale(10),
  },
  secondContainer: {
    flex: 5.4,
    paddingHorizontal: verticalScale(20),
    backgroundColor: colors.primaryThemeGradient,
  },
  headerSecondContainer: {
    flex: 0.8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'green',
  },
  mainBodyContainer: {
    flex: 5.3,
    backgroundColor: colors.primaryThemeGradient
  },
  mainInputContainer: {
    borderColor: colors.darkGreyColor,
    width: '100%',
    borderWidth: 1.3,
    bottom: Platform.OS == 'ios' ? verticalScale(10) : verticalScale(25),
    height: verticalScale(42),
    paddingVertical: Platform.OS == 'ios' ? 13 : 0
  },
  rightIconStylesInput: {
    top: verticalScale(6),
    height: verticalScale(14),
    width: verticalScale(14),
  },
  cartStyle: {
    width: verticalScale(25),
    height: verticalScale(25)
  },
  contentTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: verticalScale(20),
    paddingVertical: verticalScale(15)
  },
  contentTitleStyle: {
    fontSize: verticalScale(16),
    fontFamily: fonts.heavy,
    color: colors.blackCommonColor
  },
  seeAllContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  seeAllTextStyle: {
    fontSize: verticalScale(14),
    color: colors.primaryRedColor,
    fontFamily: fonts.light
  },
  seeAllIconStyle: {
    width: verticalScale(16),
    height: verticalScale(16),
    tintColor: colors.primaryRedColor
  },
  flatListContentStyle: {
    // justifyContent: "space-between",
    paddingHorizontal: Platform.OS == 'ios' ? verticalScale(15) : verticalScale(25),
  },
  listContain: {
    margin: verticalScale(5),
  },
  imageMainContain: {
    height: verticalScale(95)
  },
  mainHatImageStyle: {
    width: verticalScale(110),
    height: verticalScale(95),
    borderRadius: verticalScale(8)
  },
  likeIconStyle: {
    width: verticalScale(22),
    height: verticalScale(22),
  },
  touchlikeIconStyle: {
    width: verticalScale(30),
    height: verticalScale(30),
    position: 'absolute',
    right: 0,
    top: 10
  },
  contentMainTitle: {
    fontSize: verticalScale(13),
    color: colors.blackCommonColor,
    fontFamily: fonts.light,
    lineHeight: 20,
    paddingTop: verticalScale(5),
    textTransform: 'capitalize',
    width: '95%'
  },
  hatPriceStyle: {
    fontSize: verticalScale(15),
    color: colors.blackCommonColor,
    fontFamily: fonts.heavy
  },
  borderStyles: {
    width: '90%',
    height: 1.5,
    marginHorizontal: verticalScale(20),
    marginVertical: verticalScale(10)
  },
  lookinForNewMainContain: {
    margin: verticalScale(10),
  },
  hatImageLookingFor: {
    width: verticalScale(168),
    height: verticalScale(168),
    borderRadius: verticalScale(8)
  },
  rightArrowStyle: {
    width: verticalScale(25),
    height: verticalScale(25),
    position: 'absolute',
    right: 10,
    bottom: 10
  },
  mainContainerLookingOffer: {
    position: 'absolute',
  },
  descrptnView: {
    zIndex: 999,
    position: 'absolute',
    left: verticalScale(10),
    top: verticalScale(5)
},
  offerMainBoldHeading: {
    fontSize: verticalScale(20),
    fontFamily: fonts.heavy,
    color: colors.commonWhiteColor,
    width: '100%'
  },
  offerUpToText: {
    fontSize: verticalScale(11),
    fontFamily: fonts.light,
    color: colors.commonWhiteColor,
    width: '20%',
  },
  brandItemView: {
    margin: verticalScale(5),
    marginHorizontal: verticalScale(10),
    alignItems: 'center'
  },
  otherOptionImage: {
    width: verticalScale(100),
    height: verticalScale(100),
    borderRadius: verticalScale(60)
  },
  otherOptionText: {
    fontSize: verticalScale(15),
    fontFamily: fonts.heavy,
    color:colors.blackCommonColor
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
});

export default styles;
