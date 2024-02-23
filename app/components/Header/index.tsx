import React, { ReactNode } from 'react';
import { Text, StyleSheet, Image, View, StatusBar, TouchableOpacity, Falsy, ImageStyle, RegisteredStyle, TextStyle, ViewStyle, RecursiveArray, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { verticalScale } from '../../utils/scale';
import { APP_ICON_HEADER, HAT_ICON, HEADER_BACK_ICON } from '../../theme/constantImages';
import { colors } from '../../theme/colors';
import { fonts } from '../../theme/Fonts';
import { DimensionsScale } from '../../theme/Dimensions';
import DeviceInfo from 'react-native-device-info';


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
    isNotification?: any;
    RightImage3?: any;
    onPressRightImage3?: any;
    isCartCount?: any;
    headerMainLogo?: any;

}
const Header = (props: HeaderInterface) => {
    const navigation:any = useNavigation();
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
                <View style={[HeaderView, props.leftHeaderContainer,{top: props.noMiddleLabel && DeviceInfo.hasDynamicIsland() ? verticalScale(6) : 0}]}>
                    <TouchableOpacity disabled={props.isHeaderWithBackBtn ? false : props.isLeftHeaderText ? true : false} onPress={() => props.isGoBack ? navigation.goBack() : props.handleBackButton()}>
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
                    <TouchableOpacity onPress={() => navigation.navigate("Home")}>
                        <Image resizeMode='contain' style={[MainHeaderLogo,props.headerMainLogo]} source={APP_ICON_HEADER} />
                    </TouchableOpacity>
                    }
                </View>
                <View style={[HeaderView, props.rightHeaderContainer,{top: props.noMiddleLabel && DeviceInfo.hasDynamicIsland() ? verticalScale(6) : 0}]}>
                    <TouchableOpacity onPress={props.onPressRightImage} style={{ flexDirection: 'row', alignItems: 'center' }}>
                        {props.RightImage &&
                            <>
                   {props?.isNotification && <View style={{position:'absolute',backgroundColor:colors.commonRedColor,height:5,width:5,borderRadius:20,right:10,bottom:20,zIndex:9999}} />}
                                <Image
                                    resizeMode={"contain"}
                                    style={[leftRightImage, props.rightImageStyle1]}
                                    source={props.RightImage}
                                />
                              {props.isCartCount && <View style={styles.cartItemCountContainer} >
                                    <Text style={styles.countTextStyle}>{props?.isCartCount}</Text>
                                </View>}
                            </>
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
        backgroundColor: colors.primaryThemeGradient,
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
        alignItems: 'center',
    },
    MainHeadTxt: {
        fontSize: verticalScale(19),
        color: colors.blackCommonColor,
        fontFamily: fonts.heavy,
        textTransform:'capitalize'
    },
    MainHeaderLogo: {
        height: verticalScale(33),
        width: verticalScale(85),
        top: DeviceInfo.hasDynamicIsland() ? verticalScale(6) : 0
    },
    leftRightImage: {
        height: verticalScale(28),
        width: verticalScale(28),
        paddingHorizontal: verticalScale(20),
    },
    leftHeaderLabelText: {
        color: colors.headerRightTextColor,
        fontFamily: fonts.heavy,
        fontSize: verticalScale(18),
        textTransform: 'capitalize'
    },
    cartItemCountContainer: {
        position: "absolute",
        right: -5,
        top: -6,
        borderRadius: 40,
        width: DimensionsScale.width * 0.061,
        height: DimensionsScale.width * 0.061,
        backgroundColor: colors.primaryRedColor,
        alignItems: 'center',
        justifyContent: 'center'
    },
    countTextStyle: {
        color: colors.commonWhiteColor,
        fontFamily: fonts.light,
        fontSize: verticalScale(11)
    }
})
export default Header;