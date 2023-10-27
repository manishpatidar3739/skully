
import React from "react";
import { Keyboard, TouchableOpacity, Text, View, Image, GestureResponderEvent } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import Header from "../../../../components/Header";
import { BACK_ICON } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";

export interface updatePasswordOb {
  newPassword: string,
  confirmPassword: string,
  currentPassword: string,
};

interface UpdatePassword {
  handleForgotPassword: ((event: GestureResponderEvent) => void) | undefined;
  resetPasswordData: updatePasswordOb,
  setUpdatePasswordData: (value: updatePasswordOb) => void,
  handleUpdatePassword: (value: updatePasswordOb) => void
  handlebackButton: () => void
  resetPasswordValidationSchema: any
  loading: boolean
};

const UpdatePasswordView = (props: UpdatePassword) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.signUpContain}
      onPress={() => Keyboard.dismiss()}
    >
      <View style={styles.headerContainer}>
        <Header
          HeaderText={''}
          leftImg={false}
        />
      </View>
      <View style={styles.secondContainer}>
        <View style={styles.backIconContainer}>
          <View style={styles.headerImageView}>
            <TouchableOpacity onPress={props.handlebackButton}>
              <Image style={styles.backIconStyle} source={BACK_ICON} />
            </TouchableOpacity>
          </View>
          <View style={styles.headerTextView}>
            <Text style={styles.headerMainText}>{strings.Password}</Text>
          </View>
        </View>
        <Formik
          enableReinitialize
          initialValues={{
            newPassword: props.resetPasswordData.newPassword,
            confirmPassword: props.resetPasswordData.confirmPassword,
            currentPassword: props.resetPasswordData.currentPassword,
          }}
          onSubmit={(values, action) => {
            props.setUpdatePasswordData({ confirmPassword: values.confirmPassword, newPassword: values.newPassword, currentPassword: values.currentPassword });
            props.handleUpdatePassword({ confirmPassword: values.confirmPassword, newPassword: values.newPassword, currentPassword: values.currentPassword });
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
                textName={strings.currentPasswordLabel}
                editable={true}
                placeholder="Current Password"
                keyboardType="default"
                showLeftImage={true}
                autoCapitalize="none"
                value={values.currentPassword}
                onChangeText={handleChange('currentPassword')}
                onBlur={handleBlur('currentPassword')}
                error={String(errors.currentPassword || undefined)}
                isError={touched.currentPassword && errors.currentPassword}
                textInputContainer={{ color: colors.commonWhiteColor }}

              />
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
                error={String(errors.newPassword || undefined)}
                isError={touched.newPassword && errors.newPassword}
                textInputContainer={{ color: colors.commonWhiteColor }}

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
                error={String(errors.confirmPassword || undefined)}
                isError={touched.confirmPassword && errors.confirmPassword}
                textInputContainer={{ color: colors.commonWhiteColor }}

              />
              <Button
                buttonText={strings.saveLabel}
                onPress={handleSubmit}
                loading={props.loading}
                style={{ marginTop: verticalScale(20) }}
              />
              {/* <TouchableOpacity onPress={props.handleForgotPassword}>
                <Text style={[styles.forgotPasswordStyle]}>{strings.ForgetPassword}?</Text>
              </TouchableOpacity> */}
            </>
          )}
        </Formik>
      </View>
    </TouchableOpacity >
  );
};

export default UpdatePasswordView;
