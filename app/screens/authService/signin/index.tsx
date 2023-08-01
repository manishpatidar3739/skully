
import React, { useContext, useEffect, useState } from "react";
import { Share, View } from 'react-native';
import SignInView from "./components/signin";
import { useNavigation } from "@react-navigation/native";
import * as yup from 'yup';
import { useAuth } from "../../../contexts/Auth";
import strings from "../../../components/locales";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { BASEURL } from "../../../services/config";
import { apiCall } from "../../../utils/httpClient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import dynamicLinks from '@react-native-firebase/dynamic-links';

import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { colors } from "../../../theme/colors";

const SignInLogin = ({navigation}:any) => {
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
      .required(strings.firstNameRequired)
      .min(2, strings.firstNameLimit),
    password: yup
      .string()
      .min(8, ({ min }) => `Password must be at least ${min} characters`)
      .required(strings.passwordIsRequired),
  });

  async function handleLogin(username: string, password: string) {
    try {
      // let params: any = {
      //   username: username,
      //   password: password
      // }
      // const header = {
      //   'Content-Type': 'application/json'
      // }
      // const res = await apiCall('POST', apiEndPoints.USER_SIGN_IN, params, header);
      // console.log("🚀 ~ file: index.tsx:49 ~ handleLogin ~ res:", res)
      setLoading(true);
      setTimeout(async() => {
        setLoading(false);
        showCustomAlertMessage('Success !!', 'Successfully login', 'success');
        await auth.signIn('@token');
      }, 2000);
      // await auth.signIn(res.token);
      // await AsyncStorage.setItem('userData', JSON.stringify(res));
      // await AsyncStorage.setItem('userToken', JSON.stringify(res.token));
      // await setUserData(res);
    } catch (error: any) {
      console.log("🚀 ~ file: index.tsx:62 ~ handleLogin ~ error:", error)
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  GoogleSignin.configure({
    webClientId: '493442743875-terdadphii78q6gia27gmhs4v3pg8qm3.apps.googleusercontent.com', // client ID of type WEB for your server (needed to verify user ID and offline access)
    offlineAccess: false
  });

  async function handleGoogleLogin() {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      console.log("🚀 ~ file: index.tsx:78 ~ handleGoogleLogin ~ userInfo:", userInfo)
      if (userInfo) {
          GoogleSignin.signOut();
          await auth.signIn('@token');
          showCustomAlertMessage('Success !!', 'Successfully login', 'success');
      }
    } catch (error: any) {
      console.log("🚀 ~ file: index.tsx:84 ~ handleGoogleLogin ~ error:", error)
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



  useEffect(() => {
    const unsubscribe = dynamicLinks().onLink(handleLink);
    return () => { unsubscribe }
  }, [])


  const handleLink = async (link: any) => {
    const id = link.url.split('=').pop()
    console.log("handleLink ~ id:", id);
    navigation.navigate("ResetPassword");
  }

  async function handleForgotPassword() {
    // try {
    // const data:any = await generateLink()
    //    Share.share({
    //     message: data
    //    })
    // } catch (error) {
    //   console.log("error:", error)
    // }
    navigation.navigate("ForgotPassword")
  };

  async function generateLink() {
    try {
      const link = await dynamicLinks().buildShortLink({
        link: 'https://skullyproject.page.link/bjYi?id="skullyDemo',
        domainUriPrefix: "https://skullyproject.page.link",
        android:{
          packageName:'com.skully'
        },
        ios:{
          appStoreId:'12345678',
          bundleId:'org.reactjs.native.example.$(skully:rfc1034identifier)'
        }
      },dynamicLinks.ShortLinkType.DEFAULT)
      console.log("🚀 ~ file: index.tsx:143 ~ link ~ link:", link)
      // return link;
    } catch (error) {
      console.log("🚀 ~ file: index.tsx:120 ~ generateLink ~ error:", error)
      
    }
  }
  
  return (
    <View style={{ flex: 1, backgroundColor:colors.commonWhiteColor }}>
      <SignInView
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        handleLogin={handleLogin}
        loginData={loginData}
        setLoginData={setLoginData}
        navigation={navigation}
        loading={loading}
        loginValidationSchema={loginValidationSchema}
        handleForgotPassword={handleForgotPassword}
        handleGoogleLogin={handleGoogleLogin}
      />
    </View>
  );
};
export default SignInLogin;