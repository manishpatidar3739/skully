
import React, { useContext, useState } from "react";
import { View } from 'react-native';
import OtpverificationView from "./components/otpverification";
import { useNavigation } from "@react-navigation/native";
import * as yup from 'yup';
import { useAuth } from "../../../contexts/Auth";
import strings from "../../../components/locales";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { colors } from "../../../theme/colors";

const Otpverification = (props: any) => {
  const auth = useAuth();
  const navigation: any = useNavigation();
  const [loading, setLoading] = useState(false);
  const [otpverificationData, setotpverificationData] = useState({
    otp: "",
  });

  const otpverificationValidationSchema = yup.object().shape({
      otp: yup.string()
      .required(strings.otpRequired).min(4,strings.otpLengthRequired)
      // .test('len', strings('Login.verificationCode'), val => val && val.toString().length === 6 )
  });

  async function handleotpverification(otp: string) {
    try {
      // let params: any = {
      //   otp: otp,
      // }
      // const header = {
      //   'Content-Type': 'application/json'
      // }
      // const res = await apiCall('POST', apiEndPoints.USER_SIGN_IN, params, header);
      // console.log("🚀 ~ file: index.tsx:49 ~ handleotpverification ~ res:", res)
      setLoading(true);
      setTimeout(async () => {
        setLoading(false);
        showCustomAlertMessage('Success !!', 'Email successfully send to your otp address', 'success');
        navigation.navigate("ResetPassword")
      }, 3000);
      // await auth.signIn(res.token);
      // await AsyncStorage.setItem('userData', JSON.stringify(res));
      // await AsyncStorage.setItem('userToken', JSON.stringify(res.token));
      // await setUserData(res);
    } catch (error: any) {
      console.log("🚀 ~ file: index.tsx:62 ~ handleotpverification ~ error:", error)
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handlebackButton() {
    navigation.goBack(null);
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      <OtpverificationView
        handleotpverification={handleotpverification}
        handlebackButton={handlebackButton}
        otpverificationData={otpverificationData}
        setotpverificationData={setotpverificationData}
        loading={loading}
        otpverificationValidationSchema={otpverificationValidationSchema}
      />
    </View>
  );
};
export default Otpverification;