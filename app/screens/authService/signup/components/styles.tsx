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
  modalContainer: {
    justifyContent: 'flex-end',
    width: '100%',
    margin: 0
  },
  mainModalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    backgroundColor: colors.secondaryThemeColor,
    alignItems: 'center',
    height: DimensionsScale.height / 1.1
  },
  mainView: {
    alignItems: 'center'
  },
  backIconStyle: {
    width: verticalScale(28),
    height: verticalScale(28)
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
    paddingHorizontal: verticalScale(20),
  },
  borderStyles: {
    width: '100%',
    height: 1.5,
    marginHorizontal: verticalScale(20),
    marginVertical: verticalScale(10)
  },
  imageViewStyle: {
    width: DimensionsScale.width / 2.4,
    height: DimensionsScale.height / 4.8,
    marginBottom: verticalScale(10),
    backgroundColor: colors.darkGreyColor,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  itemTitleStyle: {
    fontSize: verticalScale(15),
    color: colors.secondaryThemeColor,
    fontFamily: fonts.medium
  },
  imageItemContainer: {
    flex: 4.8,
    justifyContent: 'center',
    alignItems: 'center'
  },
  crossIconStyle: {
    width: verticalScale(22),
    height: verticalScale(22),
  },
  crossIconView: {
    position: 'absolute',
    right: 10,
    zIndex: 999999,
    top: 10
  },
  mainImageStyle: {
    width: verticalScale(95),
    height: verticalScale(95),
  },
  continueButtonStyle: {
    flex: 0.8,
    width: '100%',
    justifyContent: 'center'
  },
  selectHatGridStyle: {
    marginTop: verticalScale(25),
    flex: 5.2
  },
  backIconContainer: {
    flexDirection: 'row',
    paddingVertical: verticalScale(20),
  },
  headerTextView: {
    flex: 3.5,
    justifyContent: 'center',
  },
  headerMainText: {
    fontSize: verticalScale(20),
    color: colors.commonWhiteColor,
    fontFamily: fonts.medium
  },
  headerImageView: {
    flex: 2.5,
  },
  selectHatText: {
    color: colors.commonWhiteColor,
    fontFamily: fonts.medium,
    fontSize: verticalScale(15),
    paddingTop: verticalScale(10),
    textAlign: 'left',
    width: '100%',
  },
  selectHatBackView: {
    flex: 2.2,
    justifyContent: 'center',
  },
  selectHatView: {
    flex: 3.8,
    justifyContent: 'center',
  }

});

export default styles;
