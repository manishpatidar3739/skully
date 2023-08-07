
import React from "react";
import { Keyboard, ScrollView, Platform, TouchableOpacity, Text, View, KeyboardAvoidingView, TouchableWithoutFeedback, Image, GestureResponderEvent } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import { APPLE_LOGO, APP_LOGO, GOOGLE_LOGO, PASSWORD_HIDE, PASSWORD_SHOW } from "../../../../theme/constantImages";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";

export interface loginDataOb {
  username: string,
  password: string
}
interface SignInInterface {
  setShowPassword(arg0: boolean): unknown;
  showPassword: any;
  loading: any;
  handleForgotPassword: ((event: GestureResponderEvent) => void) | undefined;
  handleGoogleLogin: any;
  navigation: any;
  loginData: loginDataOb,
  loginValidationSchema: any,
  setLoginData: (value: loginDataOb) => void,
  handleLogin: any,
}

const SignInView = (props: SignInInterface) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.signUpContain}
      onPress={() => Keyboard.dismiss()}
    >
      <KeyboardAvoidingView
        keyboardVerticalOffset={5}
        behavior={Platform.OS === 'ios' ? "padding" : undefined}
        style={styles.signUpContain}
      >
        <ScrollView bounces={false} style={styles.signUpContain} showsVerticalScrollIndicator={false}>
          <View onStartShouldSetResponder={() => true}>
            <View style={styles.headerContainer}>
              <Image
                style={styles.imageStyle}
                source={APP_LOGO}
              />
            </View>
            <View style={styles.secondContainer}>
              <Formik
                enableReinitialize
                initialValues={{
                  username: props.loginData.username,
                  password: props.loginData.password
                }}
                onSubmit={(values, action) => {
                  props.setLoginData({
                    ...props.loginData,
                    username: values.username,
                    password: values.password
                  });
                  props.handleLogin(values.username, values.password);
                }}
                validationSchema={props.loginValidationSchema}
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
                      textName={strings.usernameLabel}
                      editable={true}
                      placeholder="Enter username"
                      keyboardType="default"
                      showLeftImage={true}
                      autoCapitalize="none"
                      value={values.username}
                      onChangeText={handleChange('username')}
                      onBlur={handleBlur('username')}
                      error={String(errors.username || undefined)}
                      isError={touched.username && errors.username}
                    />
                    <RNTextInput
                      textName={strings.Password}
                      editable={true}
                      placeholder="Password"
                      keyboardType="default"
                      onChangeText={handleChange('password')}
                      onBlur={handleBlur('password')}
                      value={values.password}
                      error={String(errors.password || undefined)}
                      isError={touched.password && errors.password}
                      showRightImage={true}
                      handleRightImage={() => props.setShowPassword(!props.showPassword)}
                      secureTextEntry={!props.showPassword}
                      textInputContainer={{ paddingRight: verticalScale(50) }}
                      rightIconStyle={{ tintColor: colors.commonWhiteColor }}
                      rightImage={!props.showPassword ? PASSWORD_HIDE : PASSWORD_SHOW}
                    />
                    <Button
                      buttonText={strings.SignIn}
                      onPress={handleSubmit}
                      loading={props.loading}
                      style={{ marginTop: 5 }}
                    />
                    <TouchableOpacity onPress={props.handleForgotPassword}>
                      <Text style={styles.alreadySignInText}>{strings.ForgetPassword}</Text>
                    </TouchableOpacity>
                    <Text numberOfLines={1} style={{ color: colors.darkGreyColor, paddingVertical: 10, fontFamily: fonts.medium  }}>───────── <Text style={{ color: colors.commonWhiteColor }}>  or  </Text> ─────────</Text>
                    <Button
                      buttonText={strings.continueWithApple}
                      buttonType={'secondary'}
                      leftBtnImage={true}
                      leftIconImage={APPLE_LOGO}
                    />
                    <Button
                      buttonText={strings.continueWithGoogle}
                      onPress={props.handleGoogleLogin}
                      buttonType={'secondary'}
                      leftBtnImage={true}
                      leftIconImage={GOOGLE_LOGO}
                    />
                  </>
                )}
              </Formik>
              <TouchableOpacity style={{ paddingTop: verticalScale(35), flexDirection: 'row', alignItems: 'center' }} onPress={() => props.navigation.navigate('Signup')}>
                <Text style={[styles.alreadySignInText, { paddingVertical: 0, color: colors.commonWhiteColor }]}>{strings.DontHaveAccount}</Text>
                <Text style={[styles.alreadySignInText, { color: colors.primaryTextColor, textDecorationLine: 'underline' }]}> {strings.SignUp}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableOpacity >
  );
};

export default SignInView;
