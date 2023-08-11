import React, { ReactNode } from 'react';
import { Text, TouchableOpacity, StyleSheet, Image, ActivityIndicator, View, Alert, Falsy, GestureResponderEvent, ImageSourcePropType, ImageStyle, RecursiveArray, RegisteredStyle, TextStyle, ViewStyle } from 'react-native';
import { ButtonStyle } from './styles';
import { verticalScale } from '../../utils/scale';
import { colors } from '../../theme/colors';

interface ButtonInterface {
    buttonType?: any;
    style?: ViewStyle | Falsy | RegisteredStyle<ViewStyle> | RecursiveArray<ViewStyle | Falsy | RegisteredStyle<ViewStyle>> | readonly (ViewStyle | Falsy | RegisteredStyle<ViewStyle>)[];
    onPress?: ((event: GestureResponderEvent) => void) | undefined;
    disabled?: boolean;
    leftBtnImage?: any;
    leftIconStyle?: ImageStyle | Falsy | RegisteredStyle<ImageStyle> | RecursiveArray<ImageStyle | Falsy | RegisteredStyle<ImageStyle>> | readonly (ImageStyle | Falsy | RegisteredStyle<ImageStyle>)[];
    leftIconImage?: ImageSourcePropType | undefined;
    buttonLabelStyle?: TextStyle | Falsy | RegisteredStyle<TextStyle> | RecursiveArray<TextStyle | Falsy | RegisteredStyle<TextStyle>> | readonly (TextStyle | Falsy | RegisteredStyle<TextStyle>)[];
    buttonText?: ReactNode;
    loading?: boolean;
}
const Button = (props: ButtonInterface) => {
    const {
        button, buttonLabel
    } = styles;
    let btnStyle;
    let btnLabelStyle;
    switch (props.buttonType) {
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
    };
    return (
        <TouchableOpacity
            {...props}
            onPress={props.onPress}
            style={[btnStyle, props.style, { opacity: props.loading ? 0.7 : 1 }]}
        >
                <View style={{ flex: props.leftBtnImage ? 1.8 : 0, alignItems: 'flex-end' }}>
                    {props.leftBtnImage &&
                        <Image resizeMode='contain' style={[styles.leftImageButton, props.leftIconStyle]} source={props.leftIconImage} />
                    }
                </View>
                <View style={{ flex: props.leftBtnImage ? 4.2 : 0 }}>
                    {props.loading ? <ActivityIndicator size="small" color="white" /> :
                        <Text
                            style={[btnLabelStyle, props.buttonLabelStyle]}>
                            {props.buttonText}
                        </Text>
                    }
                </View>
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
        width: verticalScale(25),
        height: verticalScale(25),
        right: verticalScale(8)
    }
})
export default Button;