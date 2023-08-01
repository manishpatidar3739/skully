import React from 'react'
import { View, Text, StyleSheet, StyleProp, ViewStyle, TextInput, TextInputProps, Image, TouchableOpacity } from 'react-native'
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
    textStylelabel?: any
}

const RNTextInput = (Props: RNTextInputProps) => {
    return (
        <View testID={Props.testID} style={[styles.container, Props.containerStyle]}>
            {!Props.isTextLabel && <Text style={[styles.textStyle, Props.textStylelabel]}>{Props.textName}</Text>}
            {Props.showLeftImage &&
                <Image style={[styles.leftImageStyle, Props.leftIconStyle]} source={Props.leftImage} />
            }
            <TextInput
                style={[styles.textInput, Props.textInputContainer]}
                placeholderTextColor={colors.bluePrimary}
                editable
                secureTextEntry={Props.secureTextEntry}
                selectionColor={colors.commonGreyColor}
                {...Props}
            />
            {Props.showRightImage ?
                <TouchableOpacity style={[styles.rightImageStyle, Props.rightIconStyle]} onPress={() => Props.handleRightImage()}>
                    <Image style={[styles.rightImageStyle, Props.rightIconStyle]} source={Props.rightImage} />
                </TouchableOpacity> : null
            }
            {
                Props.isError &&
                <Text style={styles.error}>{Props?.error}</Text>
            }
        </View>
    )
}

export default React.memo(RNTextInput);

const styles = StyleSheet.create({
    container: {
        width: "100%",
        paddingHorizontal: 15
    },
    error: {
        fontSize: verticalScale(15),
        color: "red",
        marginLeft: 7,
        marginTop: 4,
        fontFamily: fonts.medium,
    },
    textStyle: {
        color: "#000",
        paddingVertical: verticalScale(6),
        fontWeight: "bold",
        fontFamily: fonts.medium,
    },
    textInput: {
        paddingLeft: verticalScale(20),
        paddingVertical: verticalScale(15),
        fontSize: verticalScale(18),
        fontWeight: 'bold',
        color: colors.blackColorCode,
        borderWidth: 2,
        borderColor: colors.commonGreyColor,
        borderRadius: 7,
        flexDirection: "row",
        alignItems: "center",
    },
    leftImageStyle: {
        height: 20,
        width: 20,
        position: 'absolute',
        top: verticalScale(40),
        left: 10
    },
    rightImageStyle: {
        height: 20,
        width: 20,
        position: 'absolute',
        top: verticalScale(25),
        right: 15
    }
})
