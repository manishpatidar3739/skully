
import React, { useContext, useState } from "react";
import { View } from 'react-native';
import ResetPasswordView, { resetPasswordOb } from "./components/resetpassword";
import { useNavigation } from "@react-navigation/native";
import * as Yup from 'yup';
import { useAuth } from "../../../contexts/Auth";
import strings from "../../../components/locales";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { BASEURL } from "../../../services/config";
import { apiCall } from "../../../utils/httpClient";
import { colors } from "../../../theme/colors";

const ResetPassword = () => {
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
    // try {
    //   // let params: any = {
    //   //   newPassword: newPassword,
    //   // }
    //   // const header = {
    //   //   'Content-Type': 'application/json'
    //   // }
    //   // const res = await apiCall('POST', apiEndPoints.USER_SIGN_IN, params, header);
    //   // console.log("🚀 ~ file: index.tsx:49 ~ handleResetPassword ~ res:", res)
      setLoading(true);
      setTimeout(async() => {
        setLoading(false);
        showCustomAlertMessage('Success !!', 'Password successfully changed', 'success');
      }, 2000);
    //   // await auth.signIn(res.token);
    //   // await AsyncStorage.setItem('userData', JSON.stringify(res));
    //   // await AsyncStorage.setItem('userToken', JSON.stringify(res.token));
    //   // await setUserData(res);
    // } catch (error: any) {
    //   console.log("🚀 ~ file: index.tsx:62 ~ handleResetPassword ~ error:", error)
    //   showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    // }
  };
  
  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      <ResetPasswordView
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