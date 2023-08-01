
import React from "react";
import { Keyboard, ScrollView, Platform, TouchableOpacity, Text, View, KeyboardAvoidingView, TouchableWithoutFeedback, Image } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import { FORGOT_PASSWORD } from "../../../../theme/lottiejson";
import LottieView from 'lottie-react-native';

const ForgotPasswordView = (props: any) => {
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
              source={FORGOT_PASSWORD}
              autoPlay
              loop />
            <Text style={styles.welcomeStyle} >{strings.welcome}</Text>
          </View>
          <View style={styles.secondContainer}>
            <Formik
              enableReinitialize
              initialValues={{
                email: props.forgotPasswordData.email,
              }}
              onSubmit={(values, action) => {
                props.setForgotPasswordData({
                  ...props.forgotPasswordData,
                  email: values.email,
                });
                props.handleForgotPassword(values.email);
              }}
              validationSchema={props.forgotPasswordValidationSchema}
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
                    textName={strings.Email}
                    editable={true}
                    placeholder="name@school.edu"
                    keyboardType="default"
                    showLeftImage={true}
                    autoCapitalize="none"
                    value={values.email}
                    onChangeText={handleChange('email')}
                    onBlur={handleBlur('email')}
                    placeholderTextColor={colors.bluePrimary}
                    error={String(errors.email || undefined)}
                    isError={touched.email && errors.email}
                  />
                  <Button
                    buttonText={strings.sendEmailLabel}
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

export default ForgotPasswordView;
