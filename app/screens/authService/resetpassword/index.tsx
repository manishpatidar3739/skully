
import React, { useState } from "react";
import { View } from 'react-native';
import ResetPasswordView, { resetPasswordOb } from "./components/resetpassword";
import { useNavigation } from "@react-navigation/native";
import * as Yup from 'yup';
import { useAuth } from "../../../contexts/Auth";
import strings from "../../../components/locales";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { colors } from "../../../theme/colors";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";

interface ResetPasswordInterface {
  route: any;
}
const ResetPassword = (props: ResetPasswordInterface) => {
  const params = props?.route?.params;
  const auth = useAuth();
  const navigation: any = useNavigation();
  const [loading, setLoading] = useState(false);
  const [resetPasswordData, setResetPasswordData] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const resetPasswordValidationSchema = Yup.object().shape({
    newPassword: Yup.string()
      .required(strings.newPasswordRequired)
      .min(8, ({ min }) => `New password must be at least ${min} characters`),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('newPassword')], strings.passwordMatch)
      .required(strings.confirmNewPasswordRequired),
  });

  async function handleResetPassword(value: resetPasswordOb) {
    setLoading(true);
    try {
      try {
        let data = {
          "password": value?.newPassword,
          "password_confirmation": value?.confirmPassword,
          "reset_password_token": params?.reset_password_token,
        }
        const header = {
          'Content-Type': 'application/json'
        }
        try {
          const res = await apiCall('PUT', apiEndPoints.FORGOT_PASSWORD, data, header);
          if (res.status == 200) {
            setLoading(false);
            showCustomAlertMessage('Success !!', res.data.message, 'success');
            navigation.navigate("SignIn");
          }
          setLoading(false);
        } catch (error: any) {
          console.log("handleResetPassword ~ error:", error)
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
  function handlebackButton() {
    navigation.goBack(null);
  };

  return (
    <View style={{ flex: 1 }}>
      <ResetPasswordView
        handlebackButton={handlebackButton}
        handleResetPassword={handleResetPassword}
        resetPasswordData={resetPasswordData}
        setResetPasswordData={setResetPasswordData}
        loading={loading}
        resetPasswordValidationSchema={resetPasswordValidationSchema}
      />
    </View>
  );
};
export default ResetPassword;