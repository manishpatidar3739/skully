import React from 'react';
import { Text, TouchableOpacity, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { ButtonStyle } from './styles';
import { LOGOUT_ICON } from '../../theme/constantImages';

const Button = (props: any) => {
    const {
        buttonText, style, buttonLabelStyle, onPress, disabled, buttonType, leftBtnImage, leftIconStyle, leftIconImage
    } = props;
    const {
        button, buttonLabel
    } = styles;
    let btnStyle;
    let btnLabelStyle;
    switch (buttonType) {
        case "tertiary":
            btnStyle = ButtonStyle.terButton;
            btnLabelStyle = ButtonStyle.terButtonLabel;
            break;
        case "secondary":
            btnStyle = ButtonStyle.secondaryButton;
            btnLabelStyle = ButtonStyle.secondaryButtonLabel;
            break;
        case "primary":
        default:
            btnStyle = ButtonStyle.primaryButton;
            btnLabelStyle = ButtonStyle.primaryButtonLabel;
            break;
    }
    return (
        <TouchableOpacity
            {...props}
            disabled={props.loading ? true : disabled}
            onPress={onPress}
            style={[btnStyle, style, { opacity: props.loading ? 0.3 : 1 }]}>
            {leftBtnImage &&
                <Image resizeMode='contain' style={[styles.leftImageButton, leftIconStyle]} source={leftIconImage} />
            }
            {props.loading ? <ActivityIndicator size="small" color="white" /> :
                <Text
                    style={[btnLabelStyle, buttonLabelStyle]}>
                    {buttonText}
                </Text>
            }

        </TouchableOpacity>
    );
}
Button.defaultProps = {
    buttonText: "Continue",
    buttonType: "primary"
};
const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: 20,
        paddingRight: 20,
        padding: 10,
    },
    buttonLabel: {
        fontSize: 20,
        fontFamily: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 10
    },
    leftImageButton: {
        width: 20,
        height: 20,
        right: 8
    }
})
export default Button;