
import React, { useContext, useState } from "react";
import { Keyboard, View } from 'react-native';
import ForgotPasswordView from "./components/forgotpassword";
import { useNavigation } from "@react-navigation/native";
import * as yup from 'yup';
import { useAuth } from "../../../contexts/Auth";
import strings from "../../../components/locales";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { colors } from "../../../theme/colors";

const ForgotPassword = (props: any) => {
  const auth = useAuth();
  const navigation: any = useNavigation();
  const [loading, setLoading] = useState(false);
  const [forgotPasswordData, setForgotPasswordData] = useState({
    email: "",
  });

  const forgotPasswordValidationSchema = yup.object().shape({
    email: yup
      .string()
      .matches(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter valid email')
      .required(strings.emailIsRequired),
  });

  async function handleForgotPassword(email: string) {
    try {
      // let params: any = {
      //   email: email,
      // }
      // const header = {
      //   'Content-Type': 'application/json'
      // }
      // const res = await apiCall('POST', apiEndPoints.USER_SIGN_IN, params, header);
      // console.log("🚀 ~ file: index.tsx:49 ~ handleForgotPassword ~ res:", res)
      setLoading(true);
      setTimeout(async () => {
        setLoading(false);
        showCustomAlertMessage('Success !!', 'Email successfully send to your email address', 'success');
        Keyboard.dismiss();
        navigation.navigate("OtpVerification")
      }, 2000);
      // await auth.signIn(res.token);
      // await AsyncStorage.setItem('userData', JSON.stringify(res));
      // await AsyncStorage.setItem('userToken', JSON.stringify(res.token));
      // await setUserData(res);
    } catch (error: any) {
      console.log("🚀 ~ file: index.tsx:62 ~ handleForgotPassword ~ error:", error)
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handlebackButton() {
    navigation.goBack(null);
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      <ForgotPasswordView
        handleForgotPassword={handleForgotPassword}
        handlebackButton={handlebackButton}
        forgotPasswordData={forgotPasswordData}
        setForgotPasswordData={setForgotPasswordData}
        loading={loading}
        forgotPasswordValidationSchema={forgotPasswordValidationSchema}
      />
    </View>
  );
};
export default ForgotPassword;