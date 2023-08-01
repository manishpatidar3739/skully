
import React from "react";
import { Keyboard, ScrollView, Platform, TouchableOpacity, Text, View, KeyboardAvoidingView, TouchableWithoutFeedback, Image } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import { RESET_PASSWORD } from "../../../../theme/lottiejson";
import LottieView from 'lottie-react-native';

export interface resetPasswordOb {
  newPassword: string,
  confirmPassword: string
}
interface ResetPassword {
  resetPasswordData:resetPasswordOb,
  setResetPasswordData:(value:resetPasswordOb) => void,
  handleResetPassword:(value:resetPasswordOb) => void
  resetPasswordValidationSchema:any
  loading:boolean
}

const ResetPasswordView = (props: ResetPassword) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.signUpContain}
      onPress={() => Keyboard.dismiss()}
    >
      <KeyboardAvoidingView
        keyboardVerticalOffset={50}
        behavior={Platform.OS === 'ios' ? "padding" : undefined}
        style={styles.signUpContain}
      >
        <ScrollView style={styles.signUpContain} showsVerticalScrollIndicator={false}>
          <View onStartShouldSetResponder={() => true}>
          <View style={styles.headerContainer}>
            <LottieView
              style={styles.Image}
              source={RESET_PASSWORD}
              autoPlay
              loop />
          </View>
          <View style={styles.secondContainer}>
            <Formik
              enableReinitialize
              initialValues={{
                newPassword: props.resetPasswordData.newPassword,
                confirmPassword: props.resetPasswordData.confirmPassword,
              }}
              onSubmit={(values, action) => {
                props.setResetPasswordData({confirmPassword:values.confirmPassword,newPassword:values.newPassword});
                props.handleResetPassword({confirmPassword:values.confirmPassword,newPassword:values.newPassword});
              }}
              validationSchema={props.resetPasswordValidationSchema}
            >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
                isValid,
              }) => (
                <>
                  <RNTextInput
                    textName={strings.newPasswordLabel}
                    editable={true}
                    placeholder="New Password"
                    keyboardType="default"
                    showLeftImage={true}
                    autoCapitalize="none"
                    value={values.newPassword}
                    onChangeText={handleChange('newPassword')}
                    onBlur={handleBlur('newPassword')}
                    placeholderTextColor={colors.bluePrimary}
                    error={String(errors.newPassword || undefined)}
                    isError={touched.newPassword && errors.newPassword}
                  />
                  <RNTextInput
                    textName={strings.confirmNewPasswordLabel}
                    editable={true}
                    placeholder="Confirm Password"
                    keyboardType="default"
                    showLeftImage={true}
                    autoCapitalize="none"
                    value={values.confirmPassword}
                    onChangeText={handleChange('confirmPassword')}
                    onBlur={handleBlur('confirmPassword')}
                    placeholderTextColor={colors.bluePrimary}
                    error={String(errors.confirmPassword || undefined)}
                    isError={touched.confirmPassword && errors.confirmPassword}
                  />
                  <Button
                    buttonText={strings.continue}
                    style={{ marginVertical: verticalScale(20) }}
                    onPress={handleSubmit}
                    loading={props.loading}
                  />
                </>
              )}
            </Formik>
          </View>
        </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableOpacity >
  );
};

export default ResetPasswordView;
