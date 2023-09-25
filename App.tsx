import React, { useEffect } from 'react';
import {
  Platform,
  StatusBar,
  View,
  LogBox
} from 'react-native';
import Navigation from './app/navigation/navigation';
import { AuthProvider } from './app/contexts/Auth';
// import SplashScreen from 'react-native-splash-screen'
import { UserProvider } from './app/utils/UserContext';
import FlashMessage from 'react-native-flash-message';
import { colors } from './app/theme/colors';
import ChatComponent from './app/components/ChatComponent/ChatComponent';
import Progress from './app/components/OrderTracking/ordertracking';

const App = () => {
  LogBox.ignoreLogs(['Warning: ...']); // Ignore log notification by message
  LogBox.ignoreAllLogs();//Ignore all log notifications
 
  // useEffect(() => {
  //   if (Platform.OS === 'android') {
  //     SplashScreen.show();
  //   }
  //   setTimeout(() => {
  //     SplashScreen.hide();
  //   }, 4000)
  // }, [])

  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      {Platform.OS === 'android' && <StatusBar
        translucent
        backgroundColor={colors.primaryThemeGradient}
        barStyle="dark-content"
      />}
      <AuthProvider>
        <UserProvider>
          <Navigation />
          <FlashMessage />
        </UserProvider>
      </AuthProvider>
    </View>

  );
};


export default App;
