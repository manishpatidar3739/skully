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
  welcomeStyle: {
    fontSize: 25,
    color: "#000",
    marginHorizontal: 100,
    fontWeight: "bold",
  },
  imageStyle: {
    tintColor: colors.secondaryGreyColor,
    width: verticalScale(140),
    height: verticalScale(140)
  },
  Image: {
    width: DimensionsScale.width * 0.8,
    height: DimensionsScale.height * 0.3,
    backgroundColor: colors.commonLightGreyColor,
    justifyContent: 'center',
    alignItems: 'center'
  },
  signUpContain: {
    flex: 1
  },
  alreadySignInText: {
    color: colors.commonThemeColor,
    paddingVertical: 10,
    textDecorationLine: "underline",
    fontFamily: fonts.medium,
  },
  headerContainer: {
    flex: 3,
    paddingTop: verticalScale(20),
    justifyContent: "flex-end",
    alignItems: 'center'
  },
  secondContainer: {
    flex: 3,
    width: "100%",
    alignItems: "center",
  },
});

export default styles;
