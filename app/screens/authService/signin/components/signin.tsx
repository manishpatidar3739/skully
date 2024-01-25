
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
  handleContactUs(): void;
  setShowPassword(arg0: boolean): unknown;
  showPassword: any;
  loading: any;
  handleForgotPassword: ((event: GestureResponderEvent) => void) | undefined;
  handleGoogleLogin: any;
  handleApplelogin: any;
  loginData: loginDataOb,
  loginValidationSchema: any,
  setLoginData: (value: loginDataOb) => void,
  handleLogin: any,
  handleSignUp: any,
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
        <ScrollView bounces={false} style={styles.signUpContain} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          <View style={{ flex: 1, backgroundColor: colors.primaryThemeGradient }} onStartShouldSetResponder={() => true}>
            <View style={styles.headerContainer}>
              <Image
                resizeMode={'contain'}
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
                      textName={strings.usernameLabel + ' / ' + strings.Email}
                      editable={true}
                      placeholder="Enter username / email"
                      keyboardType="default"
                      showLeftImage={true}
                      autoCapitalize="none"
                      value={values.username}
                      onChangeText={handleChange('username')}
                      onBlur={handleBlur('username')}
                      error={String(errors.username || undefined)}
                      isError={touched.username && errors.username}
                      textInputContainer={{ color: colors.commonWhiteColor }}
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
                      textInputContainer={{ paddingRight: verticalScale(50),color: colors.commonWhiteColor }}
                      rightIconStyle={{ tintColor: colors.commonWhiteColor }}
                      rightImage={!props.showPassword ? PASSWORD_HIDE : PASSWORD_SHOW}
                    />
                    <Button
                      buttonText={strings.submitLabel}
                      onPress={handleSubmit}
                      loading={props.loading}
                      buttonType={'primary'}
                      style={{ marginTop: verticalScale(20) }}
                    />
                    <TouchableOpacity onPress={props.handleForgotPassword}>
                      <Text style={[styles.alreadySignInText, { fontFamily: fonts.medium }]}>{strings.ForgetPassword}?</Text>
                    </TouchableOpacity>
                    <Text numberOfLines={1} style={styles.orLineStyle}>───────── <Text style={{ color: colors.commonWhiteColor }}>  or  </Text> ─────────</Text>
                  {Platform.OS == 'ios' &&  <Button
                      buttonText={strings.continueWithApple}
                      buttonType={'secondary'}
                      leftBtnImage={true}
                      leftIconImage={APPLE_LOGO}
                      onPress={props.handleApplelogin}
                    />}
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
              <TouchableOpacity style={{ marginTop: '7%', flexDirection: 'row', alignItems: 'center' }} onPress={props.handleSignUp}>
                <Text style={[styles.alreadySignInText, { paddingVertical: 0 }]}>{strings.DontHaveAccount}</Text>
                <Text style={[styles.alreadySignInText, { fontFamily: fonts.heavy, textDecorationLine: 'underline', bottom: Platform.OS == 'ios' ? verticalScale(3) : verticalScale(0) }]}> {strings.SignUp}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => props.handleContactUs()}>
                <Text style={[styles.alreadySignInText, { paddingVertical: 0, paddingTop: verticalScale(10) }]}>{'Need help signing up?'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableOpacity >
  );
};

export default SignInView;
