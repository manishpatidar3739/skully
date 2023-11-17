
import React, { useContext, useEffect, useState } from "react";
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

interface OtpverificationInterface {
  route: any;
}
const Otpverification = (props: OtpverificationInterface) => {
  const params = props?.route?.params;
  const { setUserData }: any = useContext(UserContext);

  const auth = useAuth();
  const navigation: any = useNavigation();
  const [timer, setTimer] = useState(59);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [loading, setLoading] = useState(false);
  const [otpverificationData, setotpverificationData] = useState({
    otp: "",
  });

  const otpverificationValidationSchema = yup.object().shape({
    otp: yup.string()
      .required(strings.otpRequired).min(4, strings.otpLengthRequired)
    // .test('len', strings('Login.verificationCode'), val => val && val.toString().length === 6 )
  });

  async function handleotpverification(otp: string) {
    const deviceToken: any = await AsyncStorage.getItem('DeviceToken');
    setLoading(true);
    try {
      let data = {
        "otp": otp,
        "confirmation_token": params?.confirmation_token,
        "device_id": JSON.parse(deviceToken)
      }
      const header = {
        'Content-Type': 'application/json',
      }
      try {
        const EndPoints = params?.otpNavigationType === 'forgot-password' ? apiEndPoints.FORGOT_PASSWORD_OTP_VERIFICATION : apiEndPoints.VERIFY_OTP
        const res = await apiCall('POST', EndPoints, data, header);
        if (res.status == 200 || res.status == 204) {
          if (params?.otpNavigationType === 'forgot-password') {
            setLoading(false);
            setTimer(0);
            setIsTimerRunning(false);
            navigation.navigate("ResetPassword", { reset_password_token: res?.headers.reset_password_token });
          } else {
            setTimer(0);
            setLoading(false);
            await auth.signIn(res.headers.authorization);
            await AsyncStorage.setItem('userToken', JSON.stringify(res.headers.authorization));
            await AsyncStorage.setItem('userData', JSON.stringify(res));
            await setUserData(res);
            navigation.push("HomeTab")
          }
        }
        setLoading(false);
        setTimer(0);
      } catch (error: any) {
        setTimer(0);
        setLoading(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger', '', 'top', '', 2500, { height: 110 });

      }
    } catch (error: any) {
      setLoading(false);
      showCustomAlertMessage('Error', 'Something went wrong', 'danger', '', 'top', '', 2500, { height: 110 });
    }
  };

  function handlebackButton() {
    navigation.goBack(null);
  }



  useEffect(() => {
    let timerInterval: any;

    if (isTimerRunning && timer > 0) {
      timerInterval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsTimerRunning(false);
      clearInterval(timerInterval);
    }

    return () => {
      clearInterval(timerInterval);
    };
  }, [timer, isTimerRunning]);

  const startTimer = async () => {
    setTimer(59);
    setIsTimerRunning(true);
    if (params?.otpNavigationType === 'forgot-password') {
      handleResendOtp()
    } else {
      handleResendRegistrationOtp()
    }
  };
  async function handleResendOtp() {
    // Simulate sending OTP at forgot password
    try {
      let data = {
        "email": params?.data?.email
      }
      const header = {
        'Content-Type': 'application/json'
      }
      try {
        const res = await apiCall('POST', apiEndPoints.FORGOT_PASSWORD, data, header);
        if (res.status == 200 || res.status == 204) {
          showCustomAlertMessage('Success', "OTP Successfully Resend", 'success');
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }
  async function handleResendRegistrationOtp() {
    // Simulate sending OTP at registration
    try {
      let data = {
        "confirmation_token": params?.confirmation_token,
      }
      const header = {
        'Content-Type': 'application/json'
      }
      try {
        const res = await apiCall('POST', apiEndPoints.RESEND_OTP_REGISTRATION, data, header);
        if (res.status == 200 || res.status == 204) {
          showCustomAlertMessage('Success', "OTP Successfully Resend", 'success');
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <View style={{ flex: 1 }}>
      <OtpverificationView
        handleotpverification={handleotpverification}
        handlebackButton={handlebackButton}
        otpverificationData={otpverificationData}
        setotpverificationData={setotpverificationData}
        loading={loading}
        otpverificationValidationSchema={otpverificationValidationSchema}
        formatTime={formatTime}
        startTimer={startTimer}
        timer={timer}
        isTimerRunning={isTimerRunning}
      />
    </View>
  );
};
export default Otpverification;