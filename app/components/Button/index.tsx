import React, { ReactNode } from 'react';
import { Text, TouchableOpacity, StyleSheet, Image, ActivityIndicator, View, Alert, Falsy, GestureResponderEvent, ImageSourcePropType, ImageStyle, RecursiveArray, RegisteredStyle, TextStyle, ViewStyle } from 'react-native';
import { ButtonStyle } from './styles';
import { verticalScale } from '../../utils/scale';
import LinearGradient from 'react-native-linear-gradient';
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
    const isColor = props.buttonType === 'secondary' ?
        [colors.secondaryButtonColor, colors.secondaryButtonColor, colors.secondaryButtonColor] :
        [colors.primaryButtonColor, '#AF5B0E'];
    return (
        <TouchableOpacity
            {...props}
            disabled={true}
            style={[btnStyle, props.style, { borderWidth: 0 }]}
        >
            <LinearGradient
                {...props}
                onTouchStart={props.onPress}
                style={props.buttonType === 'secondary' ? [btnStyle] : [btnStyle, props.style, { opacity: props.loading ? 0.7 : 1 }]}
                colors={isColor}
            >
                <View style={{ flex: props.leftBtnImage ? 1.5 : 0, alignItems: 'flex-end' }}>
                    {props.leftBtnImage &&
                        <Image resizeMode='contain' style={[styles.leftImageButton, props.leftIconStyle]} source={props.leftIconImage} />
                    }
                </View>
                <View style={{ flex: props.leftBtnImage ? 4.5 : 0 }}>
                    {props.loading ? <ActivityIndicator size="small" color="white" /> :
                        <Text
                            style={[btnLabelStyle, props.buttonLabelStyle]}>
                            {props.buttonText}
                        </Text>
                    }
                </View>
            </LinearGradient>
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
        width: verticalScale(32),
        height: verticalScale(32),
        right: 8
    }
})
export default Button;