import React, { useContext, useEffect, useRef, useState } from 'react';
import { View, Text, Image, TouchableOpacity, Animated } from 'react-native';
import { UserContext } from '../../utils/UserContext';
import { colors } from '../../theme/colors';
import { fonts } from '../../theme/Fonts';
import { verticalScale } from '../../utils/scale';
import Button from '../Button';
import { useNavigation } from '@react-navigation/core';
import { CROSS_MODAL_ICON, GUEST_POSTER } from '../../theme/constantImages';
import { useAuth } from '../../contexts/Auth';

const IsGuestModeComponent = () => {
    const { setIsGuest }: any = useContext(UserContext);
    const navigation: any = useNavigation();
  const { authData } = useAuth();
   
    function onClose() {
    // setIsGuest(false)
      navigation.goBack(null)
    };

    function handleSignIn() {
        navigation.push("SignIn")
    };

    const translateY = useRef(new Animated.Value(1000)).current;

    useEffect(() => {
        // Animate the view from bottom to top when the component mounts
        Animated.timing(translateY, {
            toValue: 0,
            duration: 500,
            useNativeDriver: false, // Make sure to set useNativeDriver to false for Android
        }).start();
    }, []);
    // useEffect(() => {
    //     if (authData) {
    //         navigation.goBack(null);
    //     }
    // }, [authData]);

    return (
        <Animated.View
            style={{
                flex: 1,
                justifyContent: 'flex-end',
                alignItems: 'center',
                backgroundColor: colors.secondaryThemeColor
            }}
        >
            <View style={{ backgroundColor: colors.primaryThemeGradient, padding: 20, borderRadius: 10, width: '100%', height: '90%' }}>
                <TouchableOpacity onPress={onClose} style={{ position: 'absolute', top: 20, right: 20 }}>
                    <Image style={{ width: 25, height: 25 }} source={CROSS_MODAL_ICON} />
                </TouchableOpacity>
                <View style={{ flex: 3.2, justifyContent: 'center', alignItems: 'center', marginTop: verticalScale(30) }}>
                    <Image style={{ height: verticalScale(190), width: verticalScale(200) }} source={GUEST_POSTER} />
                    <View style={{ paddingVertical: verticalScale(20) }}>
                        <Text style={{ fontFamily: fonts.heavy, color: colors.blackCommonColor, fontSize: verticalScale(20) }}>Enhance App Experience</Text>
                    </View>
                    <View style={{ paddingVertical: verticalScale(20), paddingTop: 0 }}>
                        <Text style={{ fontFamily: fonts.light, color: colors.blackCommonColor, fontSize: verticalScale(15), textAlign: 'center' }}>For a more comprehensive experience of the app, please log in or register.</Text>
                    </View>
                </View>
                <View style={{ flex: 2.8, justifyContent: 'center', alignItems: 'center' }}>
                    <Button buttonText={'Sign In/Sign Up'} onPress={handleSignIn} />
                </View>
            </View>
        </Animated.View>
    );
};

export default IsGuestModeComponent;
