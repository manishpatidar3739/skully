import React, { useContext, useEffect, useState } from 'react';
import { NavigationContainer, StackActions } from '@react-navigation/native';
import { TransitionPresets, createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MyTabBar from './tabBar';
import Home from '../screens/appService/home';
import SignIn from '../screens/authService/signin/index';
import Signup from '../screens/authService/signup';
import { useAuth } from '../contexts/Auth';
import { ActivityIndicator, AppState, Image, Platform, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import ChatScreen from '../screens/appService/chatscreen';
import Profile from '../screens/appService/profile';
import SearchScreen from '../screens/appService/searchscreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserContext } from '../utils/UserContext';
import ForgotPasswordView from '../screens/authService/forgotpassword';
import ResetPassword from '../screens/authService/resetpassword';
import NetInfo from '@react-native-community/netinfo';
import messaging from '@react-native-firebase/messaging';
import PushNotification, { Importance } from 'react-native-push-notification';
import PushNotificationIOS from "@react-native-community/push-notification-ios";
import { fonts } from '../theme/Fonts';
import { SPLASH_LOGO } from '../theme/lottiejson';
import { colors } from '../theme/colors';
import Otpverification from '../screens/authService/otpverification';
import Setting from '../screens/appService/settingscreen';
import EditProfile from '../screens/appService/editprofile';
import UpdatePassword from '../screens/appService/updatepassword';
import VerifyAccount from '../screens/appService/verifyaccount';
import Notifications from '../screens/appService/notifications';
import NotificationList from '../screens/appService/notificationlist';
import InviteFriends from '../screens/appService/invitefriends';
import HelpScreenView from '../screens/appService/helpscreen';
import AboutUsScreen from '../screens/appService/aboutusscreen';
import AppfeedBackScreen from '../screens/appService/appfeedbackscreen';
import ReportproblemScreen from '../screens/appService/reportproblem';
import Followingfollowlist from '../screens/appService/followingfollowlist';
import UserChatScreen from '../screens/appService/userchatscreen';
import OtherUserProfile from '../screens/appService/otheruserprofile';
import SellScreen from '../screens/appService/sellscreen';
import CreateNewListingScreen from '../screens/appService/createnewlisting';
import ListingPreview from '../screens/appService/listingpreview';
import MyAddressScreen from '../screens/appService/myaddress_screen';
import AnimatedLottieView from 'lottie-react-native';
import AddNewAddress from '../screens/appService/addnewaddress';
import CardDetailsScreen from '../screens/appService/carddetails';
import AddCardScreen from '../screens/appService/addcardscreen';
import BankAccountList from '../screens/appService/bankaccountlist';
import CartScreenView from '../screens/appService/cartscreen';
import SellerPolicyScreen from '../screens/appService/sellerpolicy';
import ContentDetail from '../screens/appService/contentdetail';
import SeeAllView from '../screens/appService/SeeAllComponent';
import CheckoutScreen from '../screens/appService/checkout';
import SoldOrderDetailsScreenView from '../screens/appService/soldorderdetails';
import { PERMISSIONS, request } from 'react-native-permissions';
import PaymentHistoryListView from '../screens/appService/paymenthistory';
import PurchaseOrderDetailsView from '../screens/appService/purchaseorderdetails';
import ListPreviewUpdate from '../screens/appService/listpreviewupdate';
import { navigate, navigationRef } from '../../rootNavigation';
import ReviewListingView from '../screens/appService/reviewlisting';
import PurchaseSoldSeeAllView from '../screens/appService/purchasesoldseeall';
import PayoutScreenView from '../screens/appService/payoutscreen';
import AddBankAccountScreenView from '../screens/appService/addbankaccountscreen';
import apiEndPoints from '../utils/apiEndPoints';
import { apiCall } from '../utils/httpClient';
import IsGuestModeComponent from '../components/IsGuestModeComponent';

const Stack: any = createStackNavigator();
const AppStack: any = createStackNavigator();
const AuthStack: any = createStackNavigator();
const GuestStack: any = createStackNavigator();
const HomeS: any = createStackNavigator();
const Tab: any = createBottomTabNavigator();

const HomeStack: any = () => {
  return (
    <HomeS.Navigator screenOptions={{ headerShown: false }}>
      <HomeS.Screen component={Home} name="HomeView" />
    </HomeS.Navigator>
  );
};

const SearchStack: any = () => {
  return (
    <HomeS.Navigator screenOptions={{ headerShown: false }}>
      <HomeS.Screen component={SearchScreen} name="Search" />
    </HomeS.Navigator>
  );
};

const SellStack: any = () => {
  return (
    <HomeS.Navigator screenOptions={{ headerShown: false }}>
      <HomeS.Screen component={SellScreen} name="SellScreen" />
    </HomeS.Navigator>
  );
};

const ChatStack: any = () => {
  return (
    <HomeS.Navigator screenOptions={{ headerShown: false }}>
      <HomeS.Screen component={ChatScreen} name="ChatView" />
    </HomeS.Navigator>
  );
};

const ProfileStack: any = () => {
  return (
    <HomeS.Navigator screenOptions={{ headerShown: false }}>
      <HomeS.Screen component={Profile} name="ProfileView" />
    </HomeS.Navigator>
  );
};

const resetStackActions = ({ navigation }: any) => ({
  tabPress: () => {
    navigation.dispatch(
      StackActions.popToTop(),
    );
  },
});

const TabStack = () => {
  const { authData } = useAuth();
  const { setUserData, userData, isGuest }: any = useContext(UserContext);

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarHideOnKeyboard: true,
        headerShown: false
      }}
      tabBar={(props: any) => <MyTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Search" component={SearchStack} />
      {authData && <Tab.Screen name="Sell" component={SellStack} />}
      <Tab.Screen name="Chat" component={ChatStack} />
     <Tab.Screen name="Profile" component={ProfileStack} />
    </Tab.Navigator>
  );
};

const AppStackScreen = () => {
  const customTransition = {
    ...TransitionPresets.ModalPresentationIOS,
    cardStyleInterpolator: ({ current, layouts }: any) => {
      return {
        cardStyle: {
          transform: [
            {
              translateY: current.progress.interpolate({
                inputRange: [0, 1],
                outputRange: [layouts.screen.height, 0],
              }),
            },
          ],
        },
      };
    },
  };
  return (
    <AppStack.Navigator
      screenOptions={{
        // cardStyle: { backgroundColor: 'transparent' },
        // cardOverlayEnabled: true,
        headerShown: false,
        // ...customTransition,
      }}
    >
      <AppStack.Screen component={TabStack} name="HomeTab" />
      <AppStack.Screen component={Setting} name="Settings" />
      <AppStack.Screen component={EditProfile} name="EditProfile" />
      <AppStack.Screen component={UpdatePassword} name="UpdatePassword" />
      <AppStack.Screen component={VerifyAccount} name="VerifyAccount" />
      <AppStack.Screen component={Notifications} name="Notification" />
      <AppStack.Screen component={NotificationList} name="NotificationList" />
      <AppStack.Screen component={BankAccountList} name="BankAccountList" />
      <AppStack.Screen component={InviteFriends} name="InviteFriends" />
      <AppStack.Screen component={HelpScreenView} name="HelpScreen" />
      <AppStack.Screen component={AboutUsScreen} name="AboutUs" />
      <AppStack.Screen component={AppfeedBackScreen} name="AppfeedBack" />
      <AppStack.Screen component={ReportproblemScreen} name="ReportProblem" />
      <AppStack.Screen component={UserChatScreen} name="UserChatScreen" />
      <AppStack.Screen component={SeeAllView} name="SeeAllScreen" />
      <AppStack.Screen component={OtherUserProfile} name="OtherUserProfile" />
      <AppStack.Screen component={CreateNewListingScreen} name="CreateNewListing" />
      <AppStack.Screen component={ForgotPasswordView} name="ForgotPassword" />
      <AppStack.Screen component={Otpverification} name="OtpVerification" />
      <AppStack.Screen component={ResetPassword} name="ResetPassword" />
      <AppStack.Screen component={ListingPreview} name="ListingPreview" />
      <AppStack.Screen component={MyAddressScreen} name="MyAddressScreen" />
      <AppStack.Screen component={AddNewAddress} name="AddNewAddress" />
      <AppStack.Screen component={AddCardScreen} name="AddCardScreen" />
      <AppStack.Screen component={CardDetailsScreen} name="CardDetails" />
      <AppStack.Screen component={CartScreenView} name="CartScreen" />
      <AppStack.Screen component={SellerPolicyScreen} name="SellerPolicy" />
      <AppStack.Screen component={ContentDetail} name="ContentDetail" />
      <AppStack.Screen component={Followingfollowlist} name="FollowFollowing" />
      <AppStack.Screen component={CheckoutScreen} name="Checkout" />
      <AppStack.Screen component={SoldOrderDetailsScreenView} name="SoldOrderDetails" />
      <AppStack.Screen component={PaymentHistoryListView} name="PaymentHistory" />
      <AppStack.Screen component={PurchaseOrderDetailsView} name="PurchaseOrderDetails" />
      <AppStack.Screen component={ListPreviewUpdate} name="ListPreviewUpdate" />
      <AppStack.Screen component={ReviewListingView} name="ReviewListing" />
      <AppStack.Screen component={PurchaseSoldSeeAllView} name="PurchaseSoldSeeAll" />
      <AppStack.Screen component={PayoutScreenView} name="PayoutScreen" />
      <AppStack.Screen component={AddBankAccountScreenView} name="AddBankAccountScreen" />
    </AppStack.Navigator>
  );
};

const AuthStackScreen = () => {
  const { setUserData, userData, isGuest }: any = useContext(UserContext);
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AppStack.Screen component={TabStack} name="HomeTab" />
      <AuthStack.Screen component={Signup} name="Signup" />
      <AppStack.Screen component={IsGuestModeComponent} name="Guest" />
      <AppStack.Screen component={SignIn} name="SignIn" />
      <AuthStack.Screen component={ForgotPasswordView} name="ForgotPassword" />
      <AuthStack.Screen component={Otpverification} name="OtpVerification" />
      <AuthStack.Screen component={ResetPassword} name="ResetPassword" />
      <AuthStack.Screen component={Setting} name="Settings" />
      <AuthStack.Screen component={EditProfile} name="EditProfile" />
      <AuthStack.Screen component={UpdatePassword} name="UpdatePassword" />
      <AuthStack.Screen component={VerifyAccount} name="VerifyAccount" />
      <AuthStack.Screen component={Notifications} name="Notification" />
      <AuthStack.Screen component={NotificationList} name="NotificationList" />
      <AuthStack.Screen component={BankAccountList} name="BankAccountList" />
      <AuthStack.Screen component={InviteFriends} name="InviteFriends" />
      <AuthStack.Screen component={HelpScreenView} name="HelpScreen" />
      <AuthStack.Screen component={AboutUsScreen} name="AboutUs" />
      <AuthStack.Screen component={AppfeedBackScreen} name="AppfeedBack" />
      <AuthStack.Screen component={ReportproblemScreen} name="ReportProblem" />
      <AuthStack.Screen component={UserChatScreen} name="UserChatScreen" />
      <AuthStack.Screen component={SeeAllView} name="SeeAllScreen" />
      <AuthStack.Screen component={OtherUserProfile} name="OtherUserProfile" />
      <AuthStack.Screen component={CreateNewListingScreen} name="CreateNewListing" />
      <AuthStack.Screen component={ListingPreview} name="ListingPreview" />
      <AuthStack.Screen component={MyAddressScreen} name="MyAddressScreen" />
      <AuthStack.Screen component={AddNewAddress} name="AddNewAddress" />
      <AuthStack.Screen component={AddCardScreen} name="AddCardScreen" />
      <AuthStack.Screen component={CardDetailsScreen} name="CardDetails" />
      <AuthStack.Screen component={CartScreenView} name="CartScreen" />
      <AuthStack.Screen component={SellerPolicyScreen} name="SellerPolicy" />
      <AuthStack.Screen component={ContentDetail} name="ContentDetail" />
      <AuthStack.Screen component={Followingfollowlist} name="FollowFollowing" />
      <AuthStack.Screen component={CheckoutScreen} name="Checkout" />
      <AuthStack.Screen component={SoldOrderDetailsScreenView} name="SoldOrderDetails" />
      <AuthStack.Screen component={PaymentHistoryListView} name="PaymentHistory" />
      <AuthStack.Screen component={PurchaseOrderDetailsView} name="PurchaseOrderDetails" />
      <AuthStack.Screen component={ListPreviewUpdate} name="ListPreviewUpdate" />
      <AuthStack.Screen component={ReviewListingView} name="ReviewListing" />
      <AuthStack.Screen component={PurchaseSoldSeeAllView} name="PurchaseSoldSeeAll" />
      <AuthStack.Screen component={PayoutScreenView} name="PayoutScreen" />
      <AuthStack.Screen component={AddBankAccountScreenView} name="AddBankAccountScreen" />
    </AuthStack.Navigator>
  );
};


const Route = () => {
  const { authData } = useAuth();
  const { setUserData, userData, isGuest }: any = useContext(UserContext);
  const [isConnected, toggleConnection] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isInternetReachable, toggleIsInternetReachable] = useState(true);
  const [appState, setAppState] = useState(AppState.currentState);

  // logged in user data from asyncstorage
  useEffect(() => {
    handleToken()
  }, []);

  async function handleToken() {
    const result: any = await AsyncStorage.getItem('userData');
    await setUserData(JSON.parse(result));
  };

  // handle internet is on or not
  useEffect(() => {
    AppState.addEventListener('change', _handleAppStateChange);
    // Subscribe
    const noConnectionInfo = NetInfo.addEventListener((state: any) => {
      setTimeout(() => {
        toggleConnection(state.isConnected);
        if (state.isInternetReachable != null) {
          toggleIsInternetReachable(state.isInternetReachable);
        }
      }, 1000);
    });
    return () => {
      noConnectionInfo();
      // AppState.removeEventListener('change', _handleAppStateChange);
    };
  }, []);

  const isNetworkAvailable = async () => {
    const response: any = await NetInfo.fetch();
    toggleConnection(response.isConnected);
    if (response.isInternetReachable != null) {
      toggleIsInternetReachable(response.isInternetReachable);
    }
  };

  const _handleAppStateChange = async (nextAppState: any) => {
    isNetworkAvailable();
    setAppState(nextAppState);
  };

  useEffect(() => {
    checkApplicationPermission()
  }, [])

  async function checkApplicationPermission() {
    let authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;
    if (authStatus == -1) {
      authStatus = await messaging().requestPermission({
        provisional: true,
      });
    }
    console.log('is enable notification after', enabled)
    if (enabled || authStatus) {
      getFcmToken()
    }
    try { await request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS) }
    catch (error) {
      console.log("error:", error)
    }
  };

  async function getFcmToken() {
    try {
      const fcmToken = await messaging().getToken();
      if (fcmToken) {
        console.log("Your fcmToken is:", fcmToken);
        await AsyncStorage.setItem('DeviceToken', JSON.stringify(fcmToken));

      } else {
        console.log("Failed", "No token received");
      }
    } catch (error) {
      console.log("getFcmToken ~ error:", error)
    }

  };

  useEffect(() => {
    // Assume a message-notification contains a "type" property in the data payload of the screen to open
    messaging().onNotificationOpenedApp((remoteMessage:any) => {
      // const result = JSON.parse(remoteMessage?.data?.payload)
      // if (result?.redirect_to == 'sender_profile') {
      //   const contentData:any = result;
      //   contentData.id = result?.sender_id;
      //   navigate("OtherUserProfile", { data: contentData })
      // } else {
        navigate("HomeTab",{data:''})
      // }
    });
    // Check whether an initial notification is available
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log(
            'Notification caused app to open from quit state:',
            remoteMessage.notification,
          );
        }
      });
    messaging().onMessage(async remoteMessage => {
      console.log("onMessage remoteMessage:", remoteMessage)
      handleDisplayNotification(remoteMessage)
    })

  }, []);

  PushNotification.createChannel(
    {
      channelId: "channel-id", // (required)
      channelName: "My channel", // (required)
      channelDescription: "A channel to categorise your notifications", // (optional) default: undefined.
      playSound: false, // (optional) default: true
      soundName: "default", // (optional) See `soundName` parameter of `localNotification` function
      importance: 4, // (optional) default: 4. Int value of the Android notification importance
      vibrate: true, // (optional) default: true. Creates the default vibration patten if true.
    },
    (created) => console.log(`createChannel returned '${created}'`) // (optional) callback returns whether the channel was created, false means it already existed.
  );


  PushNotification.configure({
    // (optional) Called when Token is generated (iOS and Android)
    onRegister: function (token: any) {
      console.log("TOKEN:", token);
    },

    // (required) Called when a remote is received or opened, or local notification is opened
    onNotification: function (notification: any) {
      if (!notification.userInteraction) {
        // This means the notification was received without being tapped by the user
        // Implement your custom logic for received notifications here
        handleDisplayNotification(notification)
      } else {
        // const result = JSON.parse(notification?.data?.payload)
        // if (result?.redirect_to == 'sender_profile') {
        //   const contentData:any = result;
        //   contentData.id = result?.sender_id;
        //   navigate("OtherUserProfile", { data: contentData })
        // } else {
          navigate("HomeTab",{data:''})
        // }
      }

    },

    // (optional) Called when Registered Action is pressed and invokeApp is false, if true onNotification will be called (Android)
    onAction: function (notification: any) {
      console.log("acitonnnnnnnnnnnnnn")
      // process the action
    },

    // (optional) Called when the user fails to register for remote notifications. Typically occurs when APNS is having issues, or the device is a simulator. (iOS)
    onRegistrationError: function (err: { message: any; }) {
      console.error(err.message, err);
    },

    // IOS ONLY (optional): default: all - Permissions to register.
    permissions: {
      alert: true,
      badge: true,
      sound: true,
    },

    // Should the initial notification be popped automatically
    // default: true
    popInitialNotification: true,

    /**
     * (optional) default: true
     * - Specified if permissions (ios) and token (android and ios) will requested or not,
     * - if not, you must call PushNotificationsHandler.requestPermissions() later
     * - if you are not using remote notification or do not have Firebase installed, use this:
     *     requestPermissions: Platform.OS === 'ios'
     */
    requestPermissions: Platform.OS === 'ios',
  });

  const [isNotificationDot, setIsNotificationDot] = useState(0);

  useEffect(() => {
    // if (userData) {
    //   handleNotificationCount();
    // } 
    // if (userData && userData?.length == 0) {
    //     if (Platform.OS == 'ios') {
    //     setIsNotificationDot(0);
    //     PushNotificationIOS.setApplicationIconBadgeNumber(0);
    //     };
    // }
  }, [appState]);

  // async function handleNotificationCount() {
  //   // setIsLoading(true);
  //   try {
  //     const header = {
  //       'Content-Type': 'application/json',
  //       'access-token': userData?.headers['access-token'],
  //       'client': userData?.headers?.client,
  //       'uid': userData?.headers?.uid
  //     }
  //     try {
  //       const res = await apiCall('GET', apiEndPoints.SEND_NOTIFICATION, null, header);
  //       if (res.status == 200) {
  //         const iscount = res.data.data.filter((val: any) => val.attributes.read == false)
  //         if (Platform.OS == 'ios') {
  //           if (userData) {
  //             PushNotificationIOS.setApplicationIconBadgeNumber(iscount.length);
  //           }
  //         };
  //         setIsNotificationDot(iscount.length)
  //       }
  //     } catch (error: any) {
  //       // showCustomAlertMessage('Error', error.errors[0], 'danger');
  //     }
  //   } catch (error: any) {
  //     // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
  //   }
  // }

  function handleDisplayNotification(params: any) {
    try {
      PushNotification.localNotification({
        /* Android Only Properties */
        channelId: 'channel-id', // (required) channelId, if the channel doesn't exist, notification will not trigger.
        ticker: "My Notification Ticker", // (optional)
        showWhen: true, // (optional) default: true
        autoCancel: true, // (optional) default: true
        // largeIcon: "ic_launcher", // (optional) default: "ic_launcher". Use "" for no large icon.
        // largeIconUrl: "https://www.example.tld/picture.jpg", // (optional) default: undefined
        // smallIcon: "ic_launcher", // (optional) default: "ic_notification" with fallback for "ic_launcher". Use "" for default small icon.
        // bigText: "My big text that will be shown when notification is expanded. Styling can be done using HTML tags(see android docs for details)", // (optional) default: "message" prop
        // subText: "This is a subText", // (optional) default: none
        // bigPictureUrl: "https://www.example.tld/picture.jpg", // (optional) default: undefined
        // bigLargeIcon: "ic_launcher", // (optional) default: undefined
        // bigLargeIconUrl: "https://www.example.tld/bigicon.jpg", // (optional) default: undefined
        // color: 'red', // (optional) default: system default
        vibrate: true, // (optional) default: true
        vibration: 300, // vibration length in milliseconds, ignored if vibrate=false, default: 1000
        tag: "some_tag", // (optional) add tag to message
        group: "group", // (optional) add group to message
        groupSummary: false, // (optional) set this notification to be the group summary for a group of notifications, default: false
        ongoing: false, // (optional) set whether this is an "ongoing" notification
        priority: "high", // (optional) set notification priority, default: high
        visibility: "private", // (optional) set notification visibility, default: private
        ignoreInForeground: false, // (optional) if true, the notification will not be visible when the app is in the foreground (useful for parity with how iOS notifications appear). should be used in combine with `com.dieam.reactnativepushnotification.notification_foreground` setting
        shortcutId: "shortcut-id", // (optional) If this notification is duplicative of a Launcher shortcut, sets the id of the shortcut, in case the Launcher wants to hide the shortcut, default undefined
        onlyAlertOnce: false, // (optional) alert will open only once with sound and notify, default: false

        when: null, // (optional) Add a timestamp (Unix timestamp value in milliseconds) pertaining to the notification (usually the time the event occurred). For apps targeting Build.VERSION_CODES.N and above, this time is not shown anymore by default and must be opted into by using `showWhen`, default: null.
        usesChronometer: false, // (optional) Show the `when` field as a stopwatch. Instead of presenting `when` as a timestamp, the notification will show an automatically updating display of the minutes and seconds since when. Useful when showing an elapsed time (like an ongoing phone call), default: false.
        timeoutAfter: null, // (optional) Specifies a duration in milliseconds after which this notification should be canceled, if it is not already canceled, default: null

        messageId: "google:message_id", // (optional) added as `message_id` to intent extras so opening push notification can find data stored by @react-native-firebase/messaging module. 

        // actions: ["Yes", "No"], // (Android only) See the doc for notification actions to know more
        invokeApp: true, // (optional) This enable click on actions to bring back the application to foreground or stay in background, default: true

        /* iOS only properties */
        category: "", // (optional) default: empty string
        // subtitle: "My Notification Subtitle", // (optional) smaller title below notification title

        /* iOS and Android properties */
        id: Platform.OS == 'ios' ? 'channel-id' : 0, // (optional) Valid unique 32 bit integer specified as string. default: Autogenerated Unique ID
        title: Platform.OS == 'ios' ? params?.notification?.title : params?.title,
        message: Platform.OS == 'ios' ? params?.notification?.body : params?.message,
        // picture: "https://www.example.tld/picture.jpg", // (optional) Display an picture with the notification, alias of `bigPictureUrl` for Android. default: undefined
        userInfo: {}, // (optional) default: {} (using null throws a JSON value '<null>' error)
        playSound: true, // (optional) default: true
        soundName: "default", // (optional) Sound to play when the notification is shown. Value of 'default' plays the default sound. It can be set to a custom sound such as 'android.resource://com.xyz/raw/my_sound'. It will look for the 'my_sound' audio file in 'res/raw' directory and play it. default: 'default' (default sound is played)
        // number: 10, // (optional) Valid 32 bit integer specified as string. default: none (Cannot be zero)
        // repeatType: "day", // (optional) Repeating interval. Check 'Repeating Notifications' section for more info.
      });
    } catch (error) {
      console.log("error----------:", error)
    }
  };


  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 3500);
  }, [])

  return (
    // isConnected && isInternetReachable ?
      <NavigationContainer ref={navigationRef}>
        {isLoading ?
          <>
            <StatusBar
              translucent={false}
              barStyle="default"
              backgroundColor={colors.primaryThemeGradient}
            />
            <View style={{
              width: "100%",
              height: "100%",
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: colors.primaryThemeGradient
            }}>
              <AnimatedLottieView
                source={SPLASH_LOGO}
                autoPlay
                duration={4000}
                loop={false}
              />
            </View>
          </>
          :
          <Stack.Navigator screenOptions={{ headerShown: false, gestureEnabled: false }}>
            {/* {authData ?
              <Stack.Screen name="App" component={AppStackScreen} />
              :
              // isGuest ?
              //   <Stack.Screen name="Guest" component={GuestStackScreen} />
              //   :
            } */}
              <Stack.Screen name="Auth" component={AuthStackScreen} />
          </Stack.Navigator>
        }
      </NavigationContainer> 
      // :
      // <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      //   <Text style={{ paddingVertical: 20, fontFamily: fonts.heavy, color: colors.blackCommonColor }}>No Internet</Text>
      //   <TouchableOpacity onPress={() => isNetworkAvailable()}>
      //     <Text style={{ fontFamily: fonts.light, color: colors.blackCommonColor }}>Retry</Text>
      //   </TouchableOpacity>
      // </View>
  );
};

export default Route;