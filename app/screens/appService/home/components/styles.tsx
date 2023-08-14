import { Dimensions, StyleSheet } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { DimensionsScale } from "../../../../theme/Dimensions";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import { Platform } from "react-native";
export const windowWidth = Dimensions.get("window").width;
export const windowHeight = Dimensions.get("window").height;

const styles = StyleSheet.create({
  homeContain: {
    flex: 1
  },
  mainHeaderContainer: {
    flex: 0.8,
    justifyContent: 'center',
    backgroundColor: colors.primaryThemeGradient,
    paddingHorizontal: verticalScale(15),
    flexDirection: 'row',
    paddingTop: verticalScale(20),
    paddingBottom: Platform.OS == 'ios' ? 0 : 20
  },
  headerFirstContainer: {
    flex: 5.2,
    justifyContent: 'center'
  },
  headerSecondContainer: {
    flex: 0.8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: verticalScale(30)
  },
  mainBodyContainer: {
    flex: 5.5,
    backgroundColor: colors.primaryThemeGradient
  },
  mainInputContainer: {
    borderColor: colors.darkGreyColor,
    width: '100%',
    borderWidth: 1.3,
  },
  rightIconStylesInput: {
    top: Platform.OS == 'ios' ? verticalScale(5) : verticalScale(7),
    height: verticalScale(20),
    width: verticalScale(20),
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
    fontSize: verticalScale(18),
    fontFamily: fonts.medium,
    color:colors.blackCommonColor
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
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: verticalScale(10),
    paddingBottom: verticalScale(10),
  },
  listContain: {
    margin: verticalScale(5)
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
    position: 'absolute',
    right: 10,
    top: 10
  },
  contentMainTitle: {
    fontSize: verticalScale(13),
    color: colors.blackCommonColor,
    fontFamily: fonts.medium,
    lineHeight: 20,
    paddingTop: verticalScale(5)
  },
  hatPriceStyle: {
    fontSize: verticalScale(15),
    color: colors.blackCommonColor,
    fontFamily: fonts.medium
  },
  borderStyles: {
    width: '90%',
    height: 1.5,
    marginHorizontal: verticalScale(20),
    marginVertical: verticalScale(10)
  },
  lookinForNewMainContain: {
    margin: verticalScale(10)
  },
  hatImageLookingFor: {
    width: verticalScale(162),
    height: verticalScale(162),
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
    left: 10,
    top: 5
  },
  offerMainBoldHeading: {
    fontSize: verticalScale(25),
    fontFamily: fonts.heavy,
    color: colors.commonWhiteColor
  },
  offerUpToText: {
    fontSize: verticalScale(10),
    fontFamily: fonts.medium,
    color: colors.commonWhiteColor
  },
  discountPercentageText: {
    fontSize: verticalScale(14),
    fontFamily: fonts.heavy,
    color: colors.commonWhiteColor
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
    color: colors.commonWhiteColor,
    fontFamily: fonts.normal
  }
});

export default styles;
