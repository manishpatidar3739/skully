
import React, { useEffect } from "react";
import { View } from 'react-native';
import SplashScreenView from "./components/splashscreen";
import { colors } from "../../../theme/colors";

const SplashScreen = ({navigation}:any) => {
      
    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.navigate('SignIn')
        }, 3000);
        return () => clearTimeout(timer);
      }, []);

    return (
        <View style={{flex:1, backgroundColor:colors.commonWhiteColor}}>
               <SplashScreenView />
        </View>
    );
};



export default SplashScreen;