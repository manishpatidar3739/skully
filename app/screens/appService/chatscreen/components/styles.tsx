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
    // paddingHorizontal: verticalScale(10),
    paddingBottom: verticalScale(8),
  },
  secondContainer: {
    flex: 5.4,
    backgroundColor: colors.primaryThemeGradient,
  },
  mainInputContainer: {
    borderColor: colors.darkGreyColor,
    width: '90%',
    borderWidth: 1.3,
    bottom: verticalScale(10),
    height: verticalScale(42),
    paddingVertical: Platform.OS == 'ios' ? 13 : 0,
    alignSelf:'center'
  },
  rightIconStylesInput: {
    height: verticalScale(20),
    width: verticalScale(20),
  },
  followerItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(10),
    paddingHorizontal: verticalScale(20)
  },
  firstContainer: {
    flex: 5
  },
  imageContainer: {
    flexDirection: 'row',
    alignItems: 'center'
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
    color:colors.blackCommonColor,
    textTransform:'capitalize'
  },
  nameTextStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(14)
  },
  followTextStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(14),
    color:colors.darkGreyColor
  },
  borderStyles: {
    height: 1,
    alignSelf: 'center',
    width:'90%',
    marginVertical: verticalScale(10)
  },
  skeletonStyle: {
    width: '90%',
    height: verticalScale(40),
    marginVertical: verticalScale(20),
    marginHorizontal:verticalScale(20),
    alignSelf: 'center'
  },
});

export default styles;
