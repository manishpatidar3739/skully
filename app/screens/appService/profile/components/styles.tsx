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
  profileViewContainer:{
    borderWidth: 2, 
    borderRadius: 40, 
    borderColor: colors.primaryOrangeColor 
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
});

export default styles;
