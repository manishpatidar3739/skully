
import React, { useState } from "react";
import { View } from 'react-native';
import ForgotPasswordView from "./components/forgotpassword";
import { useNavigation } from "@react-navigation/native";
import * as yup from 'yup';
import { useAuth } from "../../../contexts/Auth";
import strings from "../../../components/locales";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { colors } from "../../../theme/colors";

const ForgotPassword = () => {
  const auth = useAuth();
  const navigation: any = useNavigation();
  const [loading, setLoading] = useState(false);
  const [forgotPasswordData, setForgotPasswordData] = useState({
    email: "",
  });

  const forgotPasswordValidationSchema = yup.object().shape({
    email: yup
      .string()
      .matches(/^\w+([\.a-z-]?\w+)*@\w+(a-z[\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter valid email').lowercase()
      .required(strings.emailIsRequired),
  });

  const validateInput = (input: any) => {
    const emailRegex = /^\w+([\.a-z-]?\w+)*@\w+(a-z[\.-]?\w+)*(\.\w{2,3})+$/;
    // const phoneRegex = /^[0-9]{10}$/; // Assuming a 10-digit phone number format
    if (emailRegex.test(input)) {
      return true;
    } 
    // else if (phoneRegex.test(input)) {
    //   return true;
    // }
    else {
      return false;
    }
  };

  async function handleForgotPassword(email: string) {
    // let validation = validateInput(email);
    // if (validation) {
      setLoading(true);
      try {
        try {
          let data = {
            "email": email
          }
          const header = {
            'Content-Type': 'application/json'
          }
          try {
            const res = await apiCall('POST', apiEndPoints.FORGOT_PASSWORD, data, header);
            console.log("🚀 ~ file: index.tsx:41 ~ handleForgotPassword ~ res:", res.data.data.attributes)
            if (res.status == 200) {
              setLoading(false);
              navigation.navigate("OtpVerification", { confirmation_token: res?.headers?.confirmation_token, otpNavigationType: 'forgot-password', data: res?.data?.data?.attributes });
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
    // } else {
    //   showCustomAlertMessage('Error', 'Email/Mobile number is invalid', 'danger');
    // }
  };

  function handlebackButton() {
    navigation.goBack(null);
  }

  return (
    <View style={{ flex: 1 }}>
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