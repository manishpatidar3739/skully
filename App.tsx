import React, { useEffect } from 'react';
import {
  Platform,
  StatusBar,
  View,
  SafeAreaView
} from 'react-native';
import Navigation from './app/navigation/navigation';
import { AuthProvider } from './app/contexts/Auth';
import SplashScreen from 'react-native-splash-screen'
import { UserProvider } from './app/utils/UserContext';
import FlashMessage from 'react-native-flash-message';
import { colors } from './app/theme/colors';

const App = () => {

  useEffect(() => {
    if (Platform.OS === 'android') {
      SplashScreen.show();
    }
    setTimeout(() => {
      SplashScreen.hide();
    }, 4000)
  }, [])

  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      <StatusBar
        translucent
        backgroundColor={colors.commonWhiteColor}
        barStyle="dark-content"
      />
      <SafeAreaView style={{ flex: 1, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0, paddingBottom: Platform.OS === 'android' ? StatusBar.currentHeight : 0 }}>
        <AuthProvider>
          <UserProvider>
            <Navigation />
            <FlashMessage />
          </UserProvider>
        </AuthProvider>
      </SafeAreaView>
    </View>

  );
};


export default App;
