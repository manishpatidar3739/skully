
import React, { useState } from "react";
import { Image, Text, TouchableOpacity, View } from 'react-native';
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import { colors } from "../../../../theme/colors";
import { useNavigation } from "@react-navigation/native";
import { GALLERY_ICON, USER_ICON } from "../../../../theme/constantImages";

const SplashView = () => {
    return (
        <View style={styles.welcomeScreen}>
                <View style={styles.Image}>
                    <Image
                        style={styles.imageStyle}
                        source={GALLERY_ICON}
                    />
                </View>
                <Text style={styles.welcomeStyle} >{strings.welcome}</Text>
        </View>
    );
};

export default SplashView;