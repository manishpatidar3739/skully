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
  borderStyles: {
    width: '95%',
    height: 1.5,
    marginVertical: verticalScale(10)
  },
  mainNotificationContain: {
    paddingVertical: verticalScale(5),
    paddingHorizontal: verticalScale(20)
  },
  notificationContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  userProfileStyle: {
    width: verticalScale(45),
    height: verticalScale(45),
    borderRadius: verticalScale(50),
  },
  notificationDecrptn: {
    fontSize: verticalScale(14),
    color: colors.blackCommonColor,
    fontFamily: fonts.light,
    paddingLeft: verticalScale(10),
    width: '85%'
  },
  menuIconStyle: {
    width: verticalScale(24),
    height: verticalScale(24)
  },
  skeletonStyle: {
    width: '100%',
    height: verticalScale(40),
    margin: verticalScale(20),
    marginVertical: verticalScale(20),
    alignSelf: 'center'
  },
});

export default styles;
