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
  },
  secondContainer: {
    flex: 5.4,
    backgroundColor: colors.primaryThemeGradient,
    paddingTop: verticalScale(20),
  },
  payoutsItemStyle: {
    backgroundColor: colors.commonWhiteColor,
    height: verticalScale(95),
    padding: verticalScale(10),
    borderRadius: verticalScale(6),
    paddingHorizontal: verticalScale(10),
    marginVertical: verticalScale(5),
    elevation: 5,
    shadowColor: colors.primaryRedColor, // Shadow color
    shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
    shadowOpacity: 0.1, // Shadow opacity (0-1)
    shadowRadius: 4, // Shadow radius
  },
  mainPayoutsCardStyle: {
    flexDirection: 'row'
  },
  paymentSuccessStyle: {
    width: verticalScale(20),
    height: verticalScale(20),
    top: verticalScale(10)
  },
  payoutsMainView: {
    paddingLeft: verticalScale(10)
  },
  payoutsViewSuccessContain: {
    flexDirection: 'row',
    width: '68%',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(10)
  },
  paymentSuccessText: {
    fontFamily: fonts.heavy,
    color: colors.blackCommonColor
  },
  mainSeeAllPayoutsView: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 2,
    justifyContent: 'flex-end'
  },
  mainSeeAllImage: {
    width: verticalScale(14),
    height: verticalScale(14),
    tintColor: colors.primaryRedColor
  },
  seeAllTextView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllMainTextStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(12),
    color: colors.primaryRedColor
  },
  dateGreyTextStyle: {
    fontFamily: fonts.light,
    color: colors.inputLabelColor,
    fontSize: verticalScale(12)
  },
  cardLastDigitNumberStyle: {
    fontFamily: fonts.light,
    color: colors.inputLabelColor,
    fontSize: verticalScale(12),
    paddingVertical: verticalScale(5)
  },
});

export default styles;
