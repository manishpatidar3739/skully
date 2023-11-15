
import React, { useContext, useState } from "react";
import { View } from 'react-native';
import UpdatePasswordView, { updatePasswordOb } from "./components/updatepassword";
import { useNavigation } from "@react-navigation/native";
import * as Yup from 'yup';
import { useAuth } from "../../../contexts/Auth";
import strings from "../../../components/locales";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { colors } from "../../../theme/colors";
import { apiCall } from "../../../utils/httpClient";
import apiEndPoints from "../../../utils/apiEndPoints";
import { UserContext } from "../../../utils/UserContext";

const UpdatePassword = () => {
  const auth = useAuth();
  const { setUserData, userData }: any = useContext(UserContext);
  const navigation: any = useNavigation();
  const [loading, setLoading] = useState(false);
  const [resetPasswordData, setUpdatePasswordData] = useState({
    newPassword: "",
    confirmPassword: "",
    currentPassword: "",
  });

  const resetPasswordValidationSchema = Yup.object().shape({
    newPassword: Yup.string()
      .required(strings.newPasswordRequired)
      .min(8, ({ min }) => `New password must be at least ${min} characters`),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('newPassword')], strings.passwordMatch)
      .required(strings.confirmNewPasswordRequired),
    currentPassword: Yup.string()
      .required(strings.currentPasswordRequiredLabel),
  });

  async function handleUpdatePassword(value: updatePasswordOb) {
    try {
      setLoading(true);
      let data = {
        "password": value.newPassword,
        "password_confirmation": value.confirmPassword,
        "current_password": value.currentPassword,
      };
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('PUT', apiEndPoints.USER_SIGNUP, data, header);
        if (res.status == 200) {
          setUpdatePasswordData({
            newPassword: "",
            confirmPassword: "",
            currentPassword: "",
          })
          showCustomAlertMessage('Success', 'Password successfully updated', 'success');
        }
        setLoading(false);
      } catch (error: any) {
        setLoading(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      setLoading(false);
      console.log("error:", error)
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };
  function handlebackButton() {
    navigation.goBack(null);
  };

  async function handleForgotPassword() {
    navigation.navigate("ForgotPassword")
  };

  return (
    <View style={{ flex: 1 }}>
      <UpdatePasswordView
        handlebackButton={handlebackButton}
        handleUpdatePassword={handleUpdatePassword}
        resetPasswordData={resetPasswordData}
        setUpdatePasswordData={setUpdatePasswordData}
        loading={loading}
        handleForgotPassword={handleForgotPassword}
        resetPasswordValidationSchema={resetPasswordValidationSchema}
      />
    </View>
  );
};
export default UpdatePassword;