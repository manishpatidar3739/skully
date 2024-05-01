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
        flex: 0.3,
        justifyContent: 'center',
        backgroundColor: colors.primaryThemeGradient,
        paddingHorizontal: verticalScale(20),
        paddingTop: verticalScale(15)
    },
    secondContainer: {
        flex: 5.7,
        backgroundColor: colors.secondaryThemeColor,
        borderTopLeftRadius: verticalScale(20),
        borderTopRightRadius: verticalScale(20),
    },
    optionContainer: {
        flexDirection: 'row',
        paddingHorizontal: verticalScale(20),
        paddingVertical: verticalScale(15)
    },
    optionFirstContainer: {
        flex: 5.5,
        flexDirection: 'row',
        alignItems: 'center'
    },
    optionImage: {
        width: verticalScale(25),
        height: verticalScale(25)
    },
    optionTextStyle: {
        paddingLeft: verticalScale(10),
        fontFamily: fonts.heavy,
        fontSize: verticalScale(16),
        color: colors.commonWhiteColor
    },
    optionSecondContain: {
        flex: 0.5,
        alignItems: 'flex-end'
    }
});

export default styles;
