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
  mainContainer: {
    flex: 1,
  },
  headerContainer: {
    flex: 0.4,
    alignItems: 'center',
    backgroundColor: colors.primaryThemeGradient
  },
  secondContainer: {
    flex: 5.6,
    width: "100%",
    alignItems: "center",
    paddingHorizontal: verticalScale(20),
    borderTopRightRadius: verticalScale(20),
    borderTopLeftRadius: verticalScale(20),
    backgroundColor: colors.secondaryThemeColor
  },
  backIconContainer: {
    flexDirection: 'row',
    paddingVertical: verticalScale(20)
  },
  headerTextView: {
    flex: 4,
    justifyContent: 'center',
  },
  backIconStyle: {
    width: verticalScale(28),
    height: verticalScale(28)
  },
  headerMainText: {
    fontSize: verticalScale(20),
    color: colors.commonWhiteColor,
    fontFamily: fonts.heavy,
    textTransform: 'capitalize'
  },
  headerImageView: {
    flex: 2,
  },
  seeAllTextView: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  dateGreyTextStyle: {
    fontFamily: fonts.light,
    color: colors.inputLabelColor,
    fontSize: verticalScale(14),
    paddingVertical: 2
  },
  listMainContainer: {
    backgroundColor: colors.commonWhiteColor,
    paddingHorizontal: verticalScale(15),
    paddingVertical: verticalScale(10),
    borderRadius: verticalScale(6),
    marginTop: verticalScale(10)
  },
  nameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  nameTextStyle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(17),
    color: colors.blackCommonColor,
    textTransform:'capitalize',
    width:'70%'
  },
  menuIconStyle: {
    width: verticalScale(20),
    height: verticalScale(20)
  },
  addNewAddressView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(30)
  },
  imageBackGroundStyle: {
    width: verticalScale(65),
    height: verticalScale(50),
    justifyContent: 'center',
    alignItems: 'center'
  },
  addAddressImageStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    width: verticalScale(20),
    height: verticalScale(20)
  },
  addNewAddressText: {
    color: colors.primaryRedColor,
    fontFamily: fonts.light,
    fontSize: verticalScale(15),
    paddingLeft: verticalScale(10)
  },
  menuOptionItem: {
    paddingVertical: verticalScale(15),
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuOptionText: {
    fontFamily: fonts.light,
    color: colors.commonWhiteColor
  },
  modalMainContainer: {
    backgroundColor: colors.primaryRedColor,
    borderRadius: verticalScale(10)
  },
});

export default styles;
