import React, { ReactNode } from 'react';
import { Text, StyleSheet, Image, View, StatusBar, TouchableOpacity, Falsy, ImageStyle, RegisteredStyle, TextStyle, ViewStyle, RecursiveArray } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { verticalScale } from '../../utils/scale';
import { APP_ICON_HEADER, HAT_ICON, HEADER_BACK_ICON } from '../../theme/constantImages';
import { colors } from '../../theme/colors';
import { fonts } from '../../theme/Fonts';


interface HeaderInterface {
    leftHeaderContainer?: ViewStyle | Falsy | RegisteredStyle<ViewStyle> | RecursiveArray<ViewStyle | Falsy | RegisteredStyle<ViewStyle>> | readonly (ViewStyle | Falsy | RegisteredStyle<ViewStyle>)[];
    mncontainer?: ViewStyle | Falsy | RegisteredStyle<ViewStyle> | RecursiveArray<ViewStyle | Falsy | RegisteredStyle<ViewStyle>> | readonly (ViewStyle | Falsy | RegisteredStyle<ViewStyle>)[];
    isGoBack?: any;
    handleBackButton?: any;
    leftImg?: any;
    isLeftHeaderText?: any;
    leftHeaderText?: ReactNode;
    HeaderMiddleTxt?: ViewStyle | Falsy | RegisteredStyle<ViewStyle> | RecursiveArray<ViewStyle | Falsy | RegisteredStyle<ViewStyle>> | readonly (ViewStyle | Falsy | RegisteredStyle<ViewStyle>)[];
    noMiddleLabel?: any;
    MainHeadStyle?: TextStyle | Falsy | RegisteredStyle<TextStyle> | RecursiveArray<TextStyle | Falsy | RegisteredStyle<TextStyle>> | readonly (TextStyle | Falsy | RegisteredStyle<TextStyle>)[];
    HeaderText?: ReactNode;
    rightHeaderContainer?: ViewStyle | Falsy | RegisteredStyle<ViewStyle> | RecursiveArray<ViewStyle | Falsy | RegisteredStyle<ViewStyle>> | readonly (ViewStyle | Falsy | RegisteredStyle<ViewStyle>)[];
    onPressRightImage?: any;
    RightImage?: any;
    rightImageStyle1?: ImageStyle | Falsy | RegisteredStyle<ImageStyle> | RecursiveArray<ImageStyle | Falsy | RegisteredStyle<ImageStyle>> | readonly (ImageStyle | Falsy | RegisteredStyle<ImageStyle>)[];
    rightImageStyle2?: ImageStyle | Falsy | RegisteredStyle<ImageStyle> | RecursiveArray<ImageStyle | Falsy | RegisteredStyle<ImageStyle>> | readonly (ImageStyle | Falsy | RegisteredStyle<ImageStyle>)[];
    rightImageStyle3?: ImageStyle | Falsy | RegisteredStyle<ImageStyle> | RecursiveArray<ImageStyle | Falsy | RegisteredStyle<ImageStyle>> | readonly (ImageStyle | Falsy | RegisteredStyle<ImageStyle>)[];
    isRightHeaderText?: any;
    headerRightTextStyle?: TextStyle | Falsy | RegisteredStyle<TextStyle> | RecursiveArray<TextStyle | Falsy | RegisteredStyle<TextStyle>> | readonly (TextStyle | Falsy | RegisteredStyle<TextStyle>)[];
    headerRightText?: ReactNode;
    onPressRightImage2?: any;
    isHeaderWithBackBtn?: any;
    RightImage2?: any;
    RightImage3?: any;
    onPressRightImage3?: any;

}
const Header = (props: HeaderInterface) => {
    const navigation = useNavigation();
    const {
        HeaderView, HeaderMiddleView, container, MainHeadTxt, leftRightImage, MainHeaderLogo
    } = styles;
    const {

    } = props;
    return (
        <>
            <StatusBar
                translucent
                barStyle="dark-content"
            />
            <View style={[container, props.mncontainer]}>
                <View style={[HeaderView, props.leftHeaderContainer]}>
                    <TouchableOpacity disabled={props.isHeaderWithBackBtn ? false :  props.isLeftHeaderText ? true : false} onPress={() => props.isGoBack ? navigation.goBack() : props.handleBackButton()}>
                        {props.leftImg &&
                            <Image
                                resizeMode={"contain"}
                                style={[leftRightImage]}
                                source={props.leftImg}
                            />
                        }
                    </TouchableOpacity>
                    {props.isLeftHeaderText &&
                            <Text style={styles.leftHeaderLabelText}>{props.leftHeaderText}</Text>
                        }
                </View>
                <View style={[HeaderMiddleView, props.HeaderMiddleTxt]}>
                    {!props.noMiddleLabel ? <Text style={[MainHeadTxt, props.MainHeadStyle]}>
                        {props.HeaderText}
                    </Text> :
                        <Image resizeMode='contain' style={MainHeaderLogo} source={APP_ICON_HEADER} />
                    }
                </View>
                <View style={[HeaderView, props.rightHeaderContainer]}>
                    <TouchableOpacity onPress={props.onPressRightImage} style={{ flexDirection: 'row', alignItems: 'center' }}>
                        {props.RightImage && <Image
                            resizeMode={"contain"}
                            style={[leftRightImage, props.rightImageStyle1]}
                            source={props.RightImage}
                        />
                        }
                        {props.isRightHeaderText &&
                            <Text style={[styles.leftHeaderLabelText, props.headerRightTextStyle]}>{props.headerRightText}</Text>

                        }
                    </TouchableOpacity>
                    <TouchableOpacity onPress={props.onPressRightImage2} style={{ flexDirection: 'row', alignItems: 'center' }}>
                        {props.RightImage2 && <Image
                            resizeMode={"contain"}
                            style={[leftRightImage, props.rightImageStyle2]}
                            source={props.RightImage2}
                        />
                        }
                    </TouchableOpacity>
                    <TouchableOpacity onPress={props.onPressRightImage3} style={{ flexDirection: 'row', alignItems: 'center' }}>
                        {props.RightImage3 && <Image
                            resizeMode={"contain"}
                            style={[leftRightImage, props.rightImageStyle3]}
                            source={props.RightImage3}
                        />
                        }
                    </TouchableOpacity>
                </View>
            </View>

        </>
    );
}
Header.defaultProps = {
    HeaderText: "Header text",
    leftImg: HEADER_BACK_ICON
};
const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        flexDirection: 'row',
        width: '100%',
        backgroundColor: colors.primaryThemeGradient
    },
    HeaderView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
    HeaderMiddleView: {
        flex: 4,
        justifyContent: 'center',
        alignItems: 'center'
    },
    MainHeadTxt: {
        fontSize: verticalScale(19),
        color: colors.blackCommonColor,
        fontFamily: fonts.heavy
    },
    MainHeaderLogo: {
        height: verticalScale(33),
        width: verticalScale(79),
    },
    leftRightImage: {
        height: verticalScale(28),
        width: verticalScale(28),
        paddingHorizontal: verticalScale(20),
    },
    leftHeaderLabelText: {
        color: colors.headerRightTextColor,
        fontFamily: fonts.heavy,
        fontSize: verticalScale(18)
    }
})
export default Header;