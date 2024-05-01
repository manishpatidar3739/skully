import React, { ReactNode } from 'react';
import { Text, TouchableOpacity, StyleSheet, Image, ActivityIndicator, View, Alert, Falsy, GestureResponderEvent, ImageSourcePropType, ImageStyle, RecursiveArray, RegisteredStyle, TextStyle, ViewStyle, Platform } from 'react-native';
import { ButtonStyle } from './styles';
import { verticalScale } from '../../utils/scale';
import { BUTTON_LOADER } from '../../theme/lottiejson';
import AnimatedLottieView from 'lottie-react-native';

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
    buttonImageContainer?: any;
    buttonContainer?: any;
    isButtonDisabled?: any;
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
            disabled={props.loading ? true : false}
            style={[btnStyle, props.style, { opacity: props.loading ? 0.7 : 1 }]}
        >
            <View style={[styles.buttonImage,props.buttonImageContainer]}>
                {props.leftBtnImage &&
                    <Image resizeMode='contain' style={[styles.leftImageButton, props.leftIconStyle]} source={props.leftIconImage} />
                }
            </View>
            <View style={[styles.buttonContainer,props.buttonContainer]}>
                {props.loading ?
                   !props.isButtonDisabled ? <AnimatedLottieView
                        style={styles.buttonLoaderStyle}
                        source={BUTTON_LOADER} autoPlay loop />:
                        <Text
                        style={[btnLabelStyle, props.buttonLabelStyle]}>
                        {props.buttonText}
                    </Text>
                    :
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
    buttonContainer: {
        flex:  0
    },
    buttonImage: {
        flex: 0, 
        alignItems: 'flex-end' 
    },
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
        right: verticalScale(8),
        bottom: 0,
    },
    buttonLoaderStyle: {
        width: verticalScale(20),
        height: verticalScale(20),
    }
})
export default Button;