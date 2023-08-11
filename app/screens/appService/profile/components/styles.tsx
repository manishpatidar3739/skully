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
  firstContainerStyle: {
    flex: 0.8,
    justifyContent: 'center',
    backgroundColor: colors.primaryThemeGradient,
    paddingHorizontal: verticalScale(20),
    paddingTop: verticalScale(15)
  },
  secondContainer: {
    flex: 5.2,
    backgroundColor: colors.teritaryCommonGreyColor
  },
  tabContainerStyle: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.darkGreyColor,
    justifyContent: 'space-between',
    marginHorizontal: verticalScale(25)
  },
  profileDetialView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(15)
  },
  profileViewContainer: {
    borderWidth: 2,
    borderRadius: 40,
    borderColor: colors.primaryRedColor
  },
  helloUserTextStyle: {
    fontSize: verticalScale(16),
    color: colors.commonWhiteColor
  },
  borderStyles: {
    width: '100%',
    height: 1.5,
    marginHorizontal: verticalScale(15),
    alignSelf: 'center',
    marginVertical: verticalScale(10)
  },
  userNameTextStyle: {
    fontSize: verticalScale(20),
    fontFamily: fonts.medium
  },
  userNameReviewTextStyle: {
    color: colors.commonWhiteColor,
    fontSize: verticalScale(14),
    fontFamily: fonts.normal,
    paddingTop: verticalScale(4)
  },
  tabContain: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
  followingViewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(10)
  },
  userProfileStyle: {
    width: verticalScale(55),
    height: verticalScale(55)
  },
  profileStyle: {
    width: verticalScale(37),
    height: verticalScale(37)
  },
  dateOfBirthText: {
    fontSize: verticalScale(12),
    color: colors.secondaryGreyColor
  },
  listContain: {
    margin: verticalScale(5),
  },
  tabTextStyle: {
    fontSize: verticalScale(17),
    fontFamily: fonts.medium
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
    color: colors.secondaryGreyColor,
    fontFamily: fonts.medium,
    lineHeight: 20,
    paddingTop: verticalScale(5)
  },
  hatPriceStyle: {
    fontSize: verticalScale(15),
    color: colors.commonWhiteColor,
    fontFamily: fonts.medium
  },
  likesFlatListContentStyle: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: verticalScale(15),
    paddingVertical: verticalScale(10),
  },
  flatListContentStyle: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: verticalScale(10),
  },
  contentTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(10)
  },
  seeAllIconStyle: {
    width: verticalScale(16),
    height: verticalScale(16)
  },
  contentTitleStyle: {
    fontSize: verticalScale(18),
    color: colors.commonWhiteColor,
    fontFamily: fonts.medium
  },
  seeAllContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  seeAllTextStyle: {
    fontSize: verticalScale(14),
    color: colors.primaryTextColor,
    fontFamily: fonts.medium
  },

  // Reviews
  reviewMainContainer: {
    flex: 1,
    paddingHorizontal: verticalScale(20)
  },
  reviewContain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(20)
  },
  ratingTextStyle: {
    color: colors.commonWhiteColor,
    fontSize: verticalScale(22),
    fontFamily: fonts.medium
  },
  rateProfileView: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  reviewCountContainer: {
    right: verticalScale(10)
  },
  reviewCountText: {
    color: colors.commonWhiteColor,
    fontSize: verticalScale(21),
    fontFamily: fonts.medium
  },
  reviewTextStyle: {
    color: colors.commonWhiteColor,
    fontSize: verticalScale(13),
    fontFamily: fonts.normal,
    paddingTop: verticalScale(4)
  },
  rightArrowImage: {
    width: verticalScale(25),
    height: verticalScale(25)
  },
  mostRecentText: {
    paddingVertical: verticalScale(10),
    color: colors.commonWhiteColor,
    fontSize: verticalScale(16),
    fontFamily: fonts.normal,
    paddingTop: verticalScale(4)
  },
  reviewsItemContainer: {
    flexDirection: 'row',
    paddingTop: verticalScale(10),
  },
  ratingReviewsContain: {
    flexDirection:'row',
    justifyContent:'space-between',
    width:'100%',
  },
  starRatingView: {
    paddingLeft: verticalScale(10),
    width: '88%'
  },
  dateTextStyle: {
    color: colors.commonWhiteColor,
    fontSize: verticalScale(14),
    fontFamily: fonts.normal,
    paddingTop: verticalScale(4),
  },
  reviewDescription: {
    color: colors.commonWhiteColor,
    fontSize: verticalScale(13),
    fontFamily: fonts.normal,
    paddingTop: verticalScale(4)
  }
});

export default styles;
