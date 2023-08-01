import { Dimensions, StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { verticalScale } from '../../../../utils/scale';
import { DimensionsScale } from '../../../../theme/Dimensions';

export const windowWidth = Dimensions.get('window').width;
export const windowHeight = Dimensions.get('window').height;
const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        marginHorizontal: verticalScale(90)
    },
    welcomeStyle: {
        fontSize: verticalScale(35),
        color: colors.blackColorCode,
        fontWeight: "bold",
        textAlign: 'center',
        paddingVertical:verticalScale(15)
    },
    Image: {
        width: DimensionsScale.width * 0.8,
        height: DimensionsScale.height * 0.3,
        backgroundColor: colors.commonLightGreyColor,
        justifyContent: 'center',
        alignItems: 'center'
    },
    welcomeScreen: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageStyle: {
        tintColor: colors.secondaryGreyColor,
        width: verticalScale(140),
        height: verticalScale(140)
    }

});

export default styles;
