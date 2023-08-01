
import React from "react";
import { Keyboard, ScrollView, Platform, TouchableOpacity, Text, View, KeyboardAvoidingView, TouchableWithoutFeedback, Image } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import { GALLERY_ICON, PASSWORD_HIDE, PASSWORD_SHOW } from "../../../../theme/constantImages";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";

const SignInView = (props: any) => {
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
              <View style={styles.Image}>
                <Image
                  style={styles.imageStyle}
                  source={GALLERY_ICON}
                />
              </View>
              <Text style={styles.welcomeStyle} >{strings.welcome}</Text>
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
                      placeholder="Username"
                      keyboardType="default"
                      showLeftImage={true}
                      autoCapitalize="none"
                      value={values.username}
                      onChangeText={handleChange('username')}
                      onBlur={handleBlur('username')}
                      placeholderTextColor={colors.bluePrimary}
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
                      placeholderTextColor={colors.bluePrimary}
                      error={String(errors.password || undefined)}
                      isError={touched.password && errors.password}
                      showRightImage={true}
                      handleRightImage={() => props.setShowPassword(!props.showPassword)}
                      secureTextEntry={!props.showPassword}
                      textInputContainer={{ paddingRight: verticalScale(50) }}
                      rightIconStyle={{ tintColor: colors.commonGreyColor }}
                      rightImage={!props.showPassword ? PASSWORD_HIDE : PASSWORD_SHOW}
                    />
                    <TouchableOpacity onPress={props.handleForgotPassword}>
                    <Text style={styles.alreadySignInText}>{strings.ForgetPassword}</Text>
                    </TouchableOpacity>

                    <Button
                      buttonText={strings.SignIn}
                      onPress={handleSubmit}
                      loading={props.loading}
                    />
                    <Button
                      buttonText={strings.continueWithGoogle}
                      onPress={props.handleGoogleLogin}
                      style={{ marginVertical: verticalScale(20) }}
                    />
                  </>
                )}
              </Formik>
              <TouchableOpacity onPress={() => props.navigation.navigate('Signup')}>
                <Text style={[styles.alreadySignInText,{paddingVertical:0}]}>{strings.DontHaveAccount}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableOpacity >
  );
};

export default SignInView;
