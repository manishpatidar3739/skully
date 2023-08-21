
import React, { useState } from "react";
import { View } from 'react-native';
import UpdatePasswordView, { updatePasswordOb } from "./components/updatepassword";
import { useNavigation } from "@react-navigation/native";
import * as Yup from 'yup';
import { useAuth } from "../../../contexts/Auth";
import strings from "../../../components/locales";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { colors } from "../../../theme/colors";

const UpdatePassword = () => {
  const auth = useAuth();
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
    // try {
    //   // let params: any = {
    //   //   newPassword: newPassword,
    //   // }
    //   // const header = {
    //   //   'Content-Type': 'application/json'
    //   // }
    //   // const res = await apiCall('POST', apiEndPoints.USER_SIGN_IN, params, header);
      setLoading(true);
      setTimeout(async() => {
        setLoading(false);
        showCustomAlertMessage('Success !!', 'Password successfully updated', 'success');
      }, 2000);
    //   // await auth.signIn(res.token);
    //   // await AsyncStorage.setItem('userData', JSON.stringify(res));
    //   // await AsyncStorage.setItem('userToken', JSON.stringify(res.token));
    //   // await setUserData(res);
    // } catch (error: any) {
    //   showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    // }
  };
  function handlebackButton() {
    navigation.goBack(null);
  };
  
  return (
    <View style={{ flex: 1 }}>
      <UpdatePasswordView
        handlebackButton={handlebackButton}
        handleUpdatePassword={handleUpdatePassword}
        resetPasswordData={resetPasswordData}
        setUpdatePasswordData={setUpdatePasswordData}
        loading={loading}
        resetPasswordValidationSchema={resetPasswordValidationSchema}
      />
    </View>
  );
};
export default UpdatePassword;