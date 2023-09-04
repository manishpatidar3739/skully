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
    flex: 0.6,
    justifyContent: 'flex-end',
    backgroundColor: colors.primaryThemeGradient,
    paddingHorizontal: verticalScale(0),
  },
  secondContainer: {
    flex: 5.4,
    backgroundColor: colors.primaryThemeGradient,
    paddingTop: verticalScale(15)
  },
  tabContainerStyle: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.darkGreyColor,
    justifyContent: 'space-between',
    marginHorizontal: verticalScale(25),
  },
  profileDetialView: {
    width: '100%',
    height: verticalScale(200),
    justifyContent: 'center',
    alignItems: 'center'
  },
  profileViewContainer: {
    borderWidth: 8,
    borderRadius: verticalScale(50),
    width: verticalScale(95),
    height: verticalScale(95),
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colors.commonWhiteColor
  },
  userProfileStyle: {
    width: verticalScale(90),
    height: verticalScale(90),
    borderRadius: verticalScale(50)
  },
  reviewProfile: {
    width: verticalScale(40),
    height: verticalScale(40),
    justifyContent: 'center',
    alignItems: 'center'
  },
  helloUserTextStyle: {
    fontSize: verticalScale(16),
    color: colors.blackCommonColor,
    fontFamily: fonts.heavy
  },
  borderStyles: {
    width: '100%',
    height: 1,
    marginHorizontal: verticalScale(15),
    alignSelf: 'center',
    marginVertical: verticalScale(10)
  },
  userNameTextStyle: {
    fontSize: verticalScale(20),
    fontFamily: fonts.heavy,
    textTransform: 'capitalize',
    color:colors.commonWhiteColor
  },
  userNameReviewTextStyle: {
    color: colors.blackCommonColor,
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
    justifyContent: 'center',
    paddingVertical: verticalScale(10),
  },
  profileStyle: {
    width: verticalScale(37),
    height: verticalScale(37)
  },
  dateOfBirthText: {
    fontSize: verticalScale(13),
    color: colors.commonWhiteColor,
    fontFamily: fonts.light,
    paddingVertical: verticalScale(10),
    paddingTop: verticalScale(5)
  },
  listContain: {
    margin: verticalScale(5),
  },
  tabTextStyle: {
    fontSize: verticalScale(17),
    fontFamily: fonts.normal,
    color: colors.blackCommonColor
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
    fontFamily: fonts.light,
    lineHeight: 20,
    paddingTop: verticalScale(5),
    width: '95%'
  },
  hatPriceStyle: {
    fontSize: verticalScale(15),
    color: colors.blackCommonColor,
    fontFamily: fonts.heavy
  },
  likesFlatListContentStyle: {
    paddingHorizontal: verticalScale(15),
  },
  flatListContentStyle: {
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
    height: verticalScale(16),
    tintColor: colors.primaryRedColor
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
    color: colors.blackCommonColor,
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
    color: colors.blackCommonColor,
    fontSize: verticalScale(21),
    fontFamily: fonts.medium
  },
  reviewTextStyle: {
    color: colors.blackCommonColor,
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
    color: colors.blackCommonColor,
    fontSize: verticalScale(16),
    fontFamily: fonts.normal,
    paddingTop: verticalScale(4)
  },
  reviewsItemContainer: {
    flexDirection: 'row',
    paddingTop: verticalScale(10),
  },
  ratingReviewsContain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  starRatingView: {
    paddingLeft: verticalScale(10),
    width: '88%'
  },
  dateTextStyle: {
    color: colors.blackCommonColor,
    fontSize: verticalScale(12),
    fontFamily: fonts.normal,
    paddingTop: verticalScale(4),
  },
  reviewDescription: {
    color: colors.blackCommonColor,
    fontSize: verticalScale(13),
    fontFamily: fonts.normal,
    paddingTop: verticalScale(10)
  },

  userOptionModalContainer: {
    height: '25%',
    backgroundColor: colors.commonWhiteColor,
    borderRadius: verticalScale(10)
  },
  firstModalContainer: {
    flex: 0.5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: verticalScale(20),
  },
  crossImageStyle: {
    width: verticalScale(18),
    height: verticalScale(18)
  },
  modalSecondContainer: {
    flex: 1,
    paddingBottom: verticalScale(30),
    paddingHorizontal: verticalScale(20),
    paddingTop: verticalScale(30)
  },
  menuoptionIcon: {
    width: verticalScale(25),
    height: verticalScale(25),
  },
  optionContainer: {
    flexDirection: 'row',
    paddingVertical: verticalScale(8)
  },
  menuItemText: {
    fontFamily: fonts.heavy,
    paddingLeft: verticalScale(10),
  }
});

export default styles;
