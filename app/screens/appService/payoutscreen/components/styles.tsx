import { Dimensions, StyleSheet } from "react-native";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";
import { DimensionsScale } from "../../../../theme/Dimensions";

export const windowWidth = Dimensions.get("window").width;
export const windowHeight = Dimensions.get("window").height;
const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  imageStyle: {
    tintColor: colors.secondaryGreyColor,
    width: verticalScale(140),
    height: verticalScale(140)
  },
  Image: {
    width: DimensionsScale.width * 0.8,
    height: DimensionsScale.height * 0.3,
  },
  signUpContain: {
    flex: 1,
  },
  headerContainer: {
    flex: 0.4,
    alignItems: 'center',
    backgroundColor: colors.primaryThemeGradient
  },
  secondContainer: {
    flex: 5.6,
    borderTopRightRadius: verticalScale(20),
    borderTopLeftRadius: verticalScale(20),
    backgroundColor: colors.primaryThemeGradient,
  },
  backIconContainer: {
    flexDirection: 'row',
    paddingVertical: verticalScale(20),
    paddingTop:0,
    paddingHorizontal:verticalScale(20)
  },
  headerTextView: {
    flex: 3.5,
    justifyContent: 'center',
  },
  backIconStyle: {
    width: verticalScale(28),
    height: verticalScale(28)
  },
  modalContainer: {
    height: DimensionsScale.height,
    width: DimensionsScale.width,
    backgroundColor: colors.primaryThemeGradient,
    alignItems:'center',justifyContent:'center'
  },
  borderStyles: {
    width: '100%',
    height: 1,
    alignSelf:'center',
  },
  headerMainText: {
    fontSize: verticalScale(20),
    color: colors.blackCommonColor,
    fontFamily: fonts.heavy,
    textTransform:'capitalize'
  },
  headerImageView: {
    flex: 2.5,
  },
  forgotPasswordStyle: {
    color: colors.commonWhiteColor,
    paddingVertical: 10,
    fontSize: verticalScale(17),
    fontFamily: fonts.heavy, 
    textDecorationLine: 'underline'
  },
  mainInputContainer: {
    borderColor: colors.darkGreyColor,
    borderWidth: 1.3,
    bottom: verticalScale(10),
    height: verticalScale(213),
    backgroundColor: colors.commonWhiteColor,
    paddingTop: verticalScale(15)
  },
  payoutsItemStyle: {
    backgroundColor: colors.commonWhiteColor,
    height: verticalScale(95),
    padding: verticalScale(10),
    borderRadius: verticalScale(6),
    marginVertical: verticalScale(5),
    elevation: 5,
    shadowColor: colors.primaryRedColor, // Shadow color
    shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
    shadowOpacity: 0.1, // Shadow opacity (0-1)
    shadowRadius: 4, // Shadow radius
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
  mainPayoutsCardStyle: {
    flexDirection: 'row'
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
  bankAccountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(5),
    backgroundColor: colors.commonWhiteColor,
    height: verticalScale(55),
    padding: verticalScale(10),
    borderRadius: verticalScale(6),
    marginVertical: verticalScale(5),
    elevation: 5,
    shadowColor: colors.primaryRedColor, // Shadow color
    shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
    shadowOpacity: 0.1, // Shadow opacity (0-1)
    shadowRadius: 4, // Shadow radius
  },
  bankAccountImageContain: {
    flex: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankAccountTextStyle: {
    paddingLeft: verticalScale(10),
    fontFamily: fonts.heavy,
    fontSize: verticalScale(14),
    color: colors.blackCommonColor
  },
  bankAccountimageStyle: {
    width: verticalScale(25),
    height: verticalScale(25)
  },
  rightArrowContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIconStyle: {
    width: verticalScale(18),
    height: verticalScale(18)
  },

});

export default styles;
