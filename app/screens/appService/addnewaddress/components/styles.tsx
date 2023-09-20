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
  backIconStyle: {
    width: verticalScale(28),
    height: verticalScale(28)
  },
  addNewAddressContain: {
    flex: 1,
    alignItems: "center",
    width: "100%",
  },
  headerContainer: {
    flex: 0.4,
    justifyContent: "center",
    backgroundColor: colors.primaryThemeGradient
  },
  secondContainer: {
    flex: 5.6,
    width: "100%",
    backgroundColor:colors.secondaryThemeColor,
    borderTopLeftRadius: verticalScale(20),
    borderTopRightRadius: verticalScale(20),
  },
  scrollContainer: {
    flex: 1,
    width: '100%',
    paddingBottom: verticalScale(30),
    paddingHorizontal: verticalScale(20),
  },
  backIconContainer: {
    flexDirection: 'row',
    paddingVertical: verticalScale(20),
  },
  headerTextView: {
    flex: 4.2,
    justifyContent: 'center',
  },
  headerMainText: {
    fontSize: verticalScale(20),
    color: colors.commonWhiteColor,
    fontFamily: fonts.heavy,
    textTransform:'capitalize'
  },
  defaultAddressView:{
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingTop: verticalScale(10)
  },
  checkedImage:{
    width: verticalScale(24),
     height: verticalScale(24)
  },
  defaultAddressText:{
    color: colors.commonWhiteColor, 
    fontFamily: fonts.heavy, 
    left: 5
  },
  mainLocationView: {
    flex: 3,
     bottom: verticalScale(2)
  },
  useMyLocationText: {
    color: colors.commonWhiteColor,
    paddingVertical: verticalScale(8),
    fontFamily: fonts.medium,
    fontSize: verticalScale(15)
  },
  useMyLocationTextStyle: {
    color: colors.blackCommonColor,
    fontFamily: fonts.heavy,
    fontSize: verticalScale(15)
  },
  headerImageView: {
    flex: 1.8,
  },
  borderStyles: {
    width: '100%',
    height: 1,
    marginHorizontal: verticalScale(15),
    alignSelf: 'center',
    marginVertical: verticalScale(10)
  },
  pinCodeContainer: {
    flexDirection: 'row', 
    alignItems: 'center'
  },
  useMyLocationContain: {
    backgroundColor: colors.commonWhiteColor,
    height: verticalScale(45),
    borderWidth: 1.3,
    borderRadius: verticalScale(6),
    paddingLeft: verticalScale(20),
    width: '95%',
    flexDirection: 'row',
    alignItems: 'center'
  },
  locationPointImge: {
    width: verticalScale(20), 
    height: verticalScale(20), 
    right: 5
  }
});

export default styles;
