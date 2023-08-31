import { Dimensions, StyleSheet } from "react-native";
import { Platform } from "react-native";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";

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
    paddingTop:verticalScale(20)
  },
  listContain: {
    margin: verticalScale(5),
  },
  tabTextStyle: {
    fontSize: verticalScale(17),
    fontFamily: fonts.normal
  },
  imageMainContain: {
    height: verticalScale(95)
  },
  mainHatImageStyle: {
    width: verticalScale(110),
    height: verticalScale(95),
    borderRadius: verticalScale(8)
  },
  likeIconStyle: {
    width: verticalScale(22),
    height: verticalScale(22),
    position: 'absolute',
    right: 10,
    top: 10
  },
  contentMainTitle: {
    fontSize: verticalScale(13),
    color: colors.blackCommonColor,
    fontFamily: fonts.light,
    lineHeight: 20,
    paddingTop: verticalScale(5),
    width:'95%'
  },
  hatPriceStyle: {
    fontSize: verticalScale(15),
    color: colors.blackCommonColor,
    fontFamily: fonts.heavy
  },
  likesFlatListContentStyle: {
    paddingHorizontal: verticalScale(15),
  },
  deletModalMainContainer: {
    height: Platform.OS == 'ios' ? '95%' : '98%',
    backgroundColor: colors.secondaryThemeColor,
    borderTopLeftRadius: verticalScale(10),
    borderTopRightRadius: verticalScale(10),
    justifyContent: 'flex-end'
},
firstModalContainer: {
    flex: 0.2,
    padding: verticalScale(20),
    alignItems: 'flex-start',
    flexDirection: 'row',
},
modalSecondContainer: {
    flex: 4.8,
},
buttonContainer: {
    flex: 1,
    paddingHorizontal: verticalScale(20)
},
});

export default styles;
