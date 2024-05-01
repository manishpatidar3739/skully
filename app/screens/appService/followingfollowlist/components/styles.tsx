import { Dimensions, StyleSheet } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import { Platform } from "react-native";
export const windowWidth = Dimensions.get("window").width;
export const windowHeight = Dimensions.get("window").height;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1
  },
  mainHeaderContainer: {
    flex: 0.7,
    justifyContent: 'center',
    paddingHorizontal: verticalScale(15),
    flexDirection: 'row',
    backgroundColor: colors.primaryThemeGradient,
    paddingTop: verticalScale(25),
  },
  tabTextStyle: {
    fontSize: verticalScale(17),
    color: colors.blackCommonColor
  },
  tabContainerStyle: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.darkGreyColor,
    justifyContent: 'space-between',
    marginHorizontal: verticalScale(20)
  },
  tabContain: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
  mainBodyContainer: {
    flex: 5.3,
    backgroundColor: colors.primaryThemeGradient
  },
  mainInputContainer: {
    borderColor: colors.darkGreyColor,
    width: '100%',
    borderWidth: 1.3,
    bottom: verticalScale(10),
    height: verticalScale(42),
    paddingVertical: Platform.OS == 'ios' ? 13 : 0
  },
  rightIconStylesInput: {
    top: verticalScale(6),
    height: verticalScale(14),
    width: verticalScale(14),
  },
  borderStyles: {
    width: '90%',
    height: 1,
    marginHorizontal: verticalScale(15),
    alignSelf: 'center',
    marginVertical: verticalScale(10)
  },
  followerItemContainer: {
    flexDirection: 'row',
    paddingHorizontal: verticalScale(20),
    alignItems: 'center'
  },
  firstContainer: {
    flex: 4.2
  },
  imageContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  skeletonStyle: {
    width: '90%',
    height: verticalScale(40),
    margin: verticalScale(20),
    marginVertical: verticalScale(10),
    alignSelf: 'center'
  },
  userImageStyle: {
    width: verticalScale(45),
    height: verticalScale(45),
    borderRadius: verticalScale(40)
  },
  userDetailContain: {
    paddingLeft: verticalScale(10)
  },
  userNameText: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(14),
    color: colors.blackCommonColor
  },
  nameTextStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(14),
    color: colors.blackCommonColor
  },
  followTextStyle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(14),
    color: colors.primaryRedColor
  },
  mainMenuModalView: {
    width: verticalScale(150),
    right: verticalScale(0),
    position: 'absolute',
    zIndex: 99999,
    backgroundColor: colors.secondaryThemeColor,
  },
  menuOptionItem: {
    paddingVertical: verticalScale(20),
    alignItems: 'center',
    justifyContent: 'center'
  },
  menuOptionText: {
    fontFamily: fonts.light,
    color: colors.commonWhiteColor
  }
});

export default styles;
