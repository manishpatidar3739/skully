
import React, { useContext, useEffect, useState } from "react";
import { Alert, Linking, View } from 'react-native';
import SignInView from "./components/signin";
import * as yup from 'yup';
import { useAuth } from "../../../contexts/Auth";
import strings from "../../../components/locales";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import dynamicLinks from '@react-native-firebase/dynamic-links';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { colors } from "../../../theme/colors";
import { appleAuth } from '@invertase/react-native-apple-authentication';
import jwt_decode from 'jwt-decode';
import { CONTACT_US } from "../../../services/config";

const SignInLogin = ({ navigation }: any) => {
  const auth = useAuth();
  // const navigation: any = useNavigation();
  const { setUserData, userData }: any = useContext(UserContext);
  const [loading, setLoading] = useState(false);
  const [loginData, setLoginData] = useState({
    username: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);

  const loginValidationSchema = yup.object().shape({
    // username: yup
    //     .string()
    //     .matches(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter valid username')
    //     .required(strings.emailIsRequired),
    username: yup.string()
      .required(strings.firstNameRequired),
    password: yup
      .string()
      .min(8, ({ min }) => `Password must be at least ${min} characters`)
      .required(strings.passwordIsRequired),
  });

  async function handleLogin(username: string, password: string) {
    const deviceToken: any = await AsyncStorage.getItem('DeviceToken');
    setLoading(true);
    try {
      try {
        let data = {
          "email": username,
          "password": password,
          "device_id": JSON.parse(deviceToken)
        }
        const header = {
          'Content-Type': 'application/json',
        }
        try {
          const res = await apiCall('POST', apiEndPoints.USER_SIGNIN, data, header);
          if (res.status == 200) {
            if (res.data.data.attributes.confirmed) {
              setLoading(false);
              // navigation.goBack(null);
              navigation.push('HomeTab')
              await auth.signIn(res.headers.authorization);
              await AsyncStorage.setItem('userToken', JSON.stringify(res.headers.authorization));
              await AsyncStorage.setItem('userData', JSON.stringify(res));
              await setUserData(res);
            } else if (res.data.data.attributes.confirmed == null || res.data.data.attributes.confirmed == undefined || res.data.data.attributes.confirmed == "") {
              showCustomAlertMessage('Success', "Please verify your account", 'success');
              navigation.navigate("OtpVerification", { confirmation_token: res?.headers?.confirmation_token });
            }
          };
          setLoading(false);
        } catch (error: any) {
          setLoading(false);
          showCustomAlertMessage('Error', error.errors[0], 'danger');
        }
      } catch (error: any) {
        setLoading(false);
        showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    } catch (error: any) {
      setLoading(false);
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  async function handleGoogleLoginApi(userInfo: any) {
    const deviceToken: any = await AsyncStorage.getItem('DeviceToken');
    // setLoading(true);
    try {
      try {
        let google_data = {
          "uid": userInfo?.user.email,
          "user_info": {
            "email": userInfo?.user.email,
            "profile_picture_url": userInfo?.user.photo,
            "name": userInfo?.user.name,
          },
          "id_token": userInfo?.idToken,
          "provider": "google",
          "device_id": JSON.parse(deviceToken)
        }
        const header = {
          'Content-Type': 'application/json',
        }
        try {
          const res_google = await apiCall('POST', apiEndPoints.GOOGLE_APPLE_SIGNIN, google_data, header);

          if (res_google.status == 200) {
            if (res_google?.data?.data?.attributes?.user_persisted_with_different_provider) {
              showCustomAlertMessage('Error', res_google?.data.errors[0], 'danger');
            } else {
              if (res_google?.data?.data?.attributes?.user_signed_in) {
                navigation.push('HomeTab')
                await auth.signIn(res_google.headers.authorization);
                await AsyncStorage.setItem('userToken', JSON.stringify(res_google.headers.authorization));
                await AsyncStorage.setItem('userData', JSON.stringify(res_google));
                await setUserData(res_google);
              } else {
                navigation.push('Signup', { data: userInfo, isGoogleProvider: true, isFromProvider: true })
              }
            }
          } else {
            showCustomAlertMessage('Error', res_google?.data.errors[0], 'danger');
          }

        } catch (error: any) {
          setLoading(false);
          showCustomAlertMessage('Error', error.errors[0], 'danger');
        }
      } catch (error: any) {
        setLoading(false);
        showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    } catch (error: any) {
      setLoading(false);
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  async function handleAppleLoginApi(userInfo: any) {
    const deviceToken: any = await AsyncStorage.getItem('DeviceToken');
    const decodedToken: any = jwt_decode(userInfo?.identityToken);
    // Access user information from the decoded token
    const email = decodedToken.email; // Email
    // setLoading(true);
    try {
      try {
        let apple_data = {
          "uid": userInfo?.email ? userInfo?.email : email,
          "user_info": {
            "email": userInfo?.email ? userInfo?.email : email,
            "profile_picture_url": null,
            "name": userInfo?.fullName?.givenName ? userInfo?.fullName?.givenName + ' ' + userInfo?.fullName?.familyName : null,
          },
          "device_id": JSON.parse(deviceToken),
          "id_token": userInfo?.identityToken,
          "provider": "apple",
        }
        const header = {
          'Content-Type': 'application/json',
        }
        try {
          const res_apple = await apiCall('POST', apiEndPoints.GOOGLE_APPLE_SIGNIN, apple_data, header);
          if (res_apple.status == 200) {
            if (res_apple?.data?.data?.attributes?.user_persisted_with_different_provider) {
              showCustomAlertMessage('Error', res_apple?.data.errors[0], 'danger');
            } else {
              if (res_apple?.data?.data?.attributes?.user_signed_in) {
                navigation.push('HomeTab')
                await auth.signIn(res_apple.headers.authorization);
                await AsyncStorage.setItem('userToken', JSON.stringify(res_apple.headers.authorization));
                await AsyncStorage.setItem('userData', JSON.stringify(res_apple));
                await setUserData(res_apple);
              } else {
                navigation.push('Signup', { data: userInfo, isAppleProvider: true, isFromProvider: true })
              }
            }
          } else {
            showCustomAlertMessage('Error', res_apple?.data.errors[0], 'danger');
          }
          setLoading(false);
        } catch (error: any) {
          setLoading(false);
          showCustomAlertMessage('Error', error.errors[0], 'danger');
        }
      } catch (error: any) {
        setLoading(false);
        showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    } catch (error: any) {
      setLoading(false);
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  GoogleSignin.configure({
    webClientId: '803368409346-evjl29vmj3c72a4m2lulkopg2eutcvd5.apps.googleusercontent.com', // client ID of type WEB for your server (needed to verify user ID and offline access)
    offlineAccess: false
  });

  async function handleGoogleLogin() {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      if (userInfo) {
        GoogleSignin.signOut();
        handleGoogleLoginApi(userInfo);
      }
    } catch (error: any) {
      console.log("error:", error)
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        showCustomAlertMessage('Error', 'User cancelled the login flow', 'danger');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        showCustomAlertMessage('Warning', 'Sign-in is in progress already', 'warning');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        showCustomAlertMessage('Error', 'Play services not available or outdated', 'danger');
      } else {
        showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    }
  };
  async function handleApplelogin() {
    let auth = appleAuth.isSupported;
    console.log("onPressAppleLogin+++", auth);
    if (auth) {
      try {
        const appleAuthRequestResponse: any = await appleAuth.performRequest({
          requestedOperation: appleAuth.Operation.LOGIN,
          // Note: it appears putting FULL_NAME first is important, see issue #293
          requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
        });
        console.log("onPressAppleLogin+++>>>", appleAuthRequestResponse);
        handleAppleLoginApi(appleAuthRequestResponse);
      } catch (error) {
        console.log("error+++", error);
      }
    } else {
      Alert.alert('Device not supported apple authentication.')
    }
  };


  useEffect(() => {
    const unsubscribe = dynamicLinks().onLink(handleLink);
    return () => { unsubscribe }
  }, [])


  const handleLink = async (link: any) => {
    const id = link.url.split('=').pop()
    navigation.navigate("ResetPassword");
  }

  async function handleForgotPassword() {
    navigation.navigate("ForgotPassword")
  };

  async function generateLink() {
    try {
      const link = await dynamicLinks().buildShortLink({
        link: 'https://skullyproject.page.link',
        domainUriPrefix: "https://skullyproject.page.link",
        android: {
          packageName: 'com.Skully'
        },
        ios: {
          appStoreId: '12345678',
          bundleId: 'org.skully'
        }
      }, dynamicLinks.ShortLinkType.DEFAULT)
      console.log("link:", link)
      // return link;
    } catch (error) {
      console.log("error:", error)

    }
  }
  function handleSignUp(params: any) {
    navigation.push('Signup')
  }

  function handleContactUs() {
    const url = CONTACT_US; // Replace with your desired URL
    Linking.openURL(url)
      .then(() => {
        // Link opened successfully
      })
      .catch((error:any) => {
        console.error('Failed to open link: ', error);
      });
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      <SignInView
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        handleLogin={handleLogin}
        loginData={loginData}
        setLoginData={setLoginData}
        loading={loading}
        loginValidationSchema={loginValidationSchema}
        handleForgotPassword={handleForgotPassword}
        handleGoogleLogin={handleGoogleLogin}
        handleSignUp={handleSignUp}
        handleContactUs={handleContactUs}
        handleApplelogin={handleApplelogin}
      />
    </View>
  );
};
export default SignInLogin;