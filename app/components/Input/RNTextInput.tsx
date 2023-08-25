import React from 'react'
import { View, Text, StyleSheet, StyleProp, ViewStyle, TextInput, TextInputProps, Image, TouchableOpacity, Platform } from 'react-native'
import { verticalScale } from '../../utils/scale'
import { colors } from '../../theme/colors';
import { fonts } from '../../theme/Fonts';

interface RNTextInputProps extends TextInputProps {
    title?: string,
    containerStyle?: StyleProp<ViewStyle>,
    error?: string,
    sectionStyle?: StyleProp<ViewStyle>,
    showTextLength?: boolean,
    testID?: any;
    showLeftImage?: boolean,
    showRightImage?: boolean,
    textInputContainer?: any,
    leftIconStyle?: any,
    rightIconStyle?: any,
    leftImage?: any,
    rightImage?: any,
    textName?: any,
    isError?: any,
    secureTextEntry?: any,
    handleRightImage?: any,
    textStyleProps?: any
    isTextLabel?: boolean,
    textStylelabel?: any,
    mainContainerInput?: any,
    onSubmitEditing?: any,
    notValidWithFormik?: any,
}
const RNTextInput = (Props: RNTextInputProps) => {
    return (
        <View testID={Props.testID} style={[styles.container, Props.containerStyle]}>
            {!Props.isTextLabel && <Text style={[styles.textStyle, Props.textStylelabel]}>{Props.textName}</Text>}
            <View style={[styles.mainInputContainer, Props.mainContainerInput, { borderColor: Props.notValidWithFormik ? colors.darkGreyColor : Props.isError ? colors.commonRedColor : colors.commonWhiteColor   }]}>
                {Props.showLeftImage &&
                    <Image style={[styles.leftImageStyle, Props.leftIconStyle]} source={Props.leftImage} />
                }
                <TextInput
                    style={[styles.textInput, Props.textInputContainer]}
                    placeholderTextColor={colors.darkGreyColor}
                    editable
                    secureTextEntry={Props.secureTextEntry}
                    selectionColor={colors.darkGreyColor}
                    onSubmitEditing={Props.onSubmitEditing}
                    {...Props}
                />
                {Props.showRightImage ?
                    <TouchableOpacity style={[styles.rightImageStyle, Props.rightIconStyle]} onPress={Props.handleRightImage}>
                        <Image style={[styles.rightImageStyle, Props.rightIconStyle]} source={Props.rightImage} />
                    </TouchableOpacity> : null
                }
            </View>

            {
                Props.isError &&
                <Text style={styles.error}>{Props?.error}</Text>
            }
        </View>
    )
}
RNTextInput.defaultProps = {
    notValidWithFormik: false
};
export default React.memo(RNTextInput);

const styles = StyleSheet.create({
    container: {
        width: "100%",
        marginVertical: 4,
    },
    mainInputContainer: {
        borderWidth: 1.3,
        borderRadius: verticalScale(6),
        paddingLeft: verticalScale(20),
    },
    error: {
        fontSize: verticalScale(14),
        color: colors.commonRedColor,
        marginLeft: 7,
        marginTop: verticalScale(7),
        fontFamily: fonts.medium,
    },
    textStyle: {
        color: colors.commonWhiteColor,
        paddingVertical: verticalScale(8),
        fontFamily: fonts.medium,
        fontSize: verticalScale(15)
    },
    textInput: {
        fontSize: verticalScale(15),
        color: colors.darkGreyColor,
        flexDirection: "row",
        alignItems: "center",
        fontFamily: fonts.light,
        height:verticalScale(42),
    },
    leftImageStyle: {
        height: verticalScale(25),
        width: verticalScale(25),
        position: 'absolute',
        top: verticalScale(35),
        left: 10,
    },
    rightImageStyle: {
        height: verticalScale(25),
        width: verticalScale(25),
        position: 'absolute',
        top: 5,
        right: verticalScale(7),
        // tintColor: colors.commonWhiteColor
    }
})
