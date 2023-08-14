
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
import AsyncStorage from "@react-native-async-storage/async-storage";

const Otpverification = (props: any) => {
  const params =  props?.route?.params;
  const { setUserData, userData }: any = useContext(UserContext);

  console.log("🚀 ~ file: index.tsx:17 ~ Otpverification ~ props:", props.route.params)
  console.log("🚀 ~ file: index.tsx:18 ~ Otpverification ~ params:", params)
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
      setLoading(true);
      let data = {
          "otp": "0000",
          // "otp": otp,
          "confirmation_token": params?.confirmation_token,
      }
      const header = {
          'Content-Type': 'application/json'
      }
      try {
          const res = await apiCall('POST', apiEndPoints.VERIFY_OTP, data, header);
          console.log("🚀 ~ file: index.tsx:69 ~ handleotpverification ~ res:", res.headers)
          if (res.status == 200 || res.status == 204) {
              setLoading(false);
              await auth.signIn(res.headers.authorization);
              await AsyncStorage.setItem('userToken', JSON.stringify(res.headers.authorization));
              await AsyncStorage.setItem('userData', JSON.stringify(res.data));
              await setUserData(res.data);
          }
      } catch (error:any) {
          setLoading(false);
          showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
  } catch (error: any) {
      setLoading(false);
      console.log("🚀 ~ file: index.tsx:84 ~ handleRegistration ~ error:", error)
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