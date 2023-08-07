import { Dimensions, StyleSheet } from "react-native";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";

export const windowWidth = Dimensions.get("window").width;
export const windowHeight = Dimensions.get("window").height;
const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  backIconStyle: {
    width: verticalScale(35),
    height: verticalScale(35)
  },
  minInterestLabel: {
    fontSize: verticalScale(14),
    color: colors.darkGreyColor,
    fontFamily: fonts.medium
  },
  Image: {
    width: "90%",
    height: 280,
    marginTop: verticalScale(40),
    marginBottom: verticalScale(150),
  },
  welcomeScreen: {
    flex: 1,
    alignItems: "center",
    width: "100%",
  },
  alreadySignInText: {
    color: colors.commonThemeColor,
    paddingVertical: 20,
    textDecorationLine: "underline",
    fontFamily: fonts.medium,
  },
  headerContainer: {
    flex: 0.4,
    justifyContent: "center",
    backgroundColor: colors.primaryThemeGradient
  },
  secondContainer: {
    flex: 5.6,
    width: "100%",
    alignItems: "center",
    backgroundColor: colors.secondaryThemeColor
  },
  mainContainList: {
    alignItems: "center",
    marginRight: verticalScale(15),
  },
  scrollContainer: {
    flex: 1,
    width: '100%',
    alignItems: "center",
    backgroundColor: colors.secondaryThemeColor,
    paddingBottom: verticalScale(30),
    paddingHorizontal: verticalScale(35),
  },
  borderStyles: {
    width: '100%',
    height: 1.5,
    marginHorizontal: verticalScale(20),
    marginVertical: verticalScale(10)
  },
  listContainerStyle: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: verticalScale(20),
    paddingHorizontal: 20
  },
  imageViewStyle: {
    width: verticalScale(80),
    height: verticalScale(80),
    backgroundColor: colors.darkGreyColor,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: "row",
  },
  mainImageStyle: {
    width: verticalScale(76),
    height: verticalScale(76),
  },
  backIconContainer: {
    flexDirection: 'row',
    paddingVertical: verticalScale(20)
  },
  headerTextView: {
    flex: 3.5,
    justifyContent: 'center'
  },
  headerMainText: {
    fontSize: verticalScale(23),
    color: colors.commonWhiteColor,
    fontFamily: fonts.medium
  },
  headerImageView: {
    flex: 2.5
  },
  selectHatText: {
    color: colors.commonWhiteColor,
    fontFamily: fonts.medium,
    fontSize: verticalScale(17),
    paddingTop: verticalScale(10),
    textAlign: 'left',
    width: '90%'
  },

});

export default styles;
