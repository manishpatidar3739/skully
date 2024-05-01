import { Dimensions, StyleSheet } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";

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
  pushnotificationText: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(16),
    color: colors.blackCommonColor
  },
  optionConatiner: {
    flexDirection: 'row',
    paddingTop: verticalScale(20),
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: verticalScale(20),
    paddingBottom:verticalScale(15)
  },
  rightArrowStyle: {
    width: verticalScale(18),
    height: verticalScale(18)
  }
});

export default styles;
