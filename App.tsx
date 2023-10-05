import React from 'react';
import {
  Platform,
  StatusBar,
  View,
  LogBox
} from 'react-native';
import Navigation from './app/navigation/navigation';
import { AuthProvider } from './app/contexts/Auth';
import { UserProvider } from './app/utils/UserContext';
import FlashMessage from 'react-native-flash-message';
import { colors } from './app/theme/colors';
import { StripeProvider } from '@stripe/stripe-react-native';
import { stripeConfig } from './app/utils/stripe';

const App = () => {
  LogBox.ignoreLogs(['Warning: ...']); // Ignore log notification by message
  LogBox.ignoreAllLogs();//Ignore all log notifications
  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      {Platform.OS === 'android' && <StatusBar
        translucent
        backgroundColor={colors.primaryThemeGradient}
        barStyle="dark-content"
      />}
      <AuthProvider>
        <UserProvider>
          <StripeProvider {...stripeConfig}>
            <Navigation />
          </StripeProvider>
          <FlashMessage />
        </UserProvider>
      </AuthProvider>
    </View>

  );
};


export default App;
