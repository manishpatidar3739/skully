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
        flex: 0.8,
        justifyContent: 'center',
        backgroundColor: colors.primaryThemeGradient,
        paddingHorizontal: verticalScale(10),
        paddingTop: verticalScale(15)
    },
    secondContainer: {
        flex: 5.2,
        backgroundColor: colors.primaryThemeGradient,
        paddingHorizontal: verticalScale(20)
    },
    mainInputContainer: {
        borderColor: colors.darkGreyColor,
        width: '100%',
        borderWidth: 1.3,
        bottom:  verticalScale(10),
        height: verticalScale(42),
        paddingVertical :  Platform.OS == 'ios' ? 13 : 0
      },
      rightIconStylesInput: {
        height: verticalScale(20),
        width: verticalScale(20),
      },
      followerItemContainer: {
        flexDirection: 'row', 
        alignItems: 'center',
        paddingVertical: verticalScale(5)
      },
      firstContainer: {
        flex: 5 
      },
      imageContainer: {
        flexDirection: 'row', 
        alignItems: 'center' 
      },
      userImageStyle: {
        width: verticalScale(45), 
        height: verticalScale(45),
        borderRadius: verticalScale(40)
      },
      userDetailContain: {
        paddingLeft: verticalScale(10) 
      },
      userNameText: {
        fontFamily: fonts.heavy, 
        fontSize: verticalScale(14)
      },
      nameTextStyle: {
        fontFamily: fonts.light, 
        fontSize: verticalScale(14)
      },
      followTextStyle: {
        fontFamily: fonts.light, 
        fontSize: verticalScale(14), 
      },
      borderStyles: {
        height: 1,
        marginHorizontal: verticalScale(15),
        alignSelf: 'center',
        marginVertical: verticalScale(10)
      },
});

export default styles;
