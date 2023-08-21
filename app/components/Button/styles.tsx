import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { verticalScale } from '../../utils/scale';
import { fonts } from '../../theme/Fonts';

const BaseStyle = StyleSheet.create({
    button: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal:verticalScale(20),
        borderRadius: verticalScale(6),
        paddingVertical: verticalScale(15),
        width: '100%',
        flexDirection:'row',
        marginVertical: verticalScale(10)
    },
    buttonLabel: {
        fontSize: verticalScale(15),
        color: colors.commonWhiteColor,
        fontFamily: fonts.medium
    },
});

const Styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flex: 0.7
    },
    body: {
        flex: 5.3,
        backgroundColor: 'white'
    },

});

export const ButtonStyle = StyleSheet.create({
    primaryButton: {
        ...BaseStyle.button,
        backgroundColor: colors.primaryButtonColor,
    },
    primaryButtonLabel: {
        ...BaseStyle.buttonLabel,
        color: colors.commonWhiteColor,
    },
    terButton: {
        ...BaseStyle.button,
        backgroundColor: colors.primaryThemeGradient,
        borderWidth: 1,
    },
    terButtonLabel: {
        ...BaseStyle.buttonLabel,
        color: colors.blackCommonColor,
    },
    secondaryButton: {
        ...BaseStyle.button,
        backgroundColor: colors.secondaryThemeColor,
        borderWidth: 1.3,
        borderColor: colors.commonWhiteColor,
        paddingVertical: verticalScale(13),
    },
    secondaryButtonLabel: {
        ...BaseStyle.buttonLabel,
        color: colors.commonWhiteColor,
    },
});

export default Styles;