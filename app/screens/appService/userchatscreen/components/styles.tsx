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
        justifyContent: 'flex-end',
        paddingHorizontal: verticalScale(20),
        flexDirection: 'row',
        height: DimensionsScale.height / 8,
        backgroundColor: colors.primaryThemeGradient,
        paddingTop: '10%'
    },
    secondContainer: {
        flex: 6,
        paddingHorizontal: verticalScale(20),
        backgroundColor: colors.primaryThemeGradient,
    },
    headerView: {
        flexDirection: "row",
        paddingHorizontal: 20,
        alignItems: "flex-end",
        backgroundColor: colors.primaryThemeGradient,
        flex: 0.8
    },
    menuIconStyle: {
        width: verticalScale(24),
        height: verticalScale(24),
    },
    groupnameTxt: {
        fontSize: verticalScale(15),
        color: colors.blackColorCode,
        fontFamily: fonts.heavy,
        maxWidth: verticalScale(250)
    },
    iconStyle: {
        height: verticalScale(25),
        width: verticalScale(25),
    },
    txtInput: {
        borderWidth: 0.5,
        borderColor: colors.darkGreyColor,
        borderRadius: 8,
        flex: 1,
        minHeight: verticalScale(45),
        maxHeight: verticalScale(250),
        fontFamily: fonts.light,
        textAlignVertical: 'center',
    },
    inputView: {
        flexDirection: "row",
        width: '100%',
        alignItems: 'center',
    },
    inputIcon: {
        flex: 4,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.primaryThemeGradient
    },
    ImageView: { width: 35, height: 35, borderRadius: 30 },
    modal: {
        justifyContent: 'flex-end',
        margin: 0,
        flex: 0.5,
        top: '42%',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 999
    },
    mainMenuModalView: {
        width: verticalScale(150),
        position: 'absolute',
        zIndex: 9999,
        right:20,
        top: 60,
        backgroundColor: colors.commonWhiteColor,
        elevation: 5,
        shadowColor: colors.primaryRedColor, // Shadow color
        shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
        shadowOpacity: 0.1, // Shadow opacity (0-1)
        shadowRadius: 4, // Shadow radius
    },
    menuOptionItem: {
        paddingVertical: verticalScale(15),
        alignItems: 'center',
        justifyContent: 'center'
    },
    menuOptionText: {
        fontFamily: fonts.light,
        color: colors.blackCommonColor
    }
});

export default styles;
