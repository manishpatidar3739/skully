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
    paddingVertical: verticalScale(20),
  },
  headerTextView: {
    flex: 4.5,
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
    textTransform:'capitalize'
  },
  headerImageView: {
    flex: 1.5,
  },
  dateGreyTextStyle: {
    fontFamily: fonts.light,
    color: colors.commonWhiteColor,
    fontSize: verticalScale(14),
    paddingVertical: 2,
    
  },
  listMainContainer: {
    paddingVertical: verticalScale(10),
    borderRadius: verticalScale(6),
    marginTop: verticalScale(10),
    flexDirection: 'row',
  },
  nameTextStyle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(20),
    color: colors.commonWhiteColor
  },
  menuIconStyle: {
    width: verticalScale(24),
    height: verticalScale(24)
  },
  addNewAddressView: {
    flexDirection: 'row',
    alignItems: 'center',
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
  bankCardView: {
    width: verticalScale(65),
    height: verticalScale(65),
    borderWidth: verticalScale(2),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: verticalScale(6),
    borderColor: colors.commonWhiteColor
  },
  bankCardImage: {
    width: verticalScale(50),
    height: verticalScale(50)
  },
  bankMenuIconView: {
    flex: 0.5,
    justifyContent: 'flex-start',
    alignItems: 'flex-end'
  },
  mainMenuModalView: {
    width:  verticalScale(150),
    position:'absolute',
    zIndex:9999,
    bottom:-10,
    backgroundColor: colors.commonWhiteColor,
  },
  menuOptionItem: {
    paddingVertical:verticalScale(15),
    alignItems:'center',
    justifyContent:'center'
  },
  menuOptionText: {
    fontFamily:fonts.light,
    color:colors.blackCommonColor
  }
});

export default styles;
