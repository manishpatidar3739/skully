
import React from "react";
import { Keyboard, ScrollView, Platform, TouchableOpacity, Text, View, KeyboardAvoidingView, TouchableWithoutFeedback, Image } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import LottieView from 'lottie-react-native';
import Header from "../../../../components/Header";
import { BACK_ICON } from "../../../../theme/constantImages";
import { GestureResponderEvent } from "react-native-modal";

interface ForgotPasswordInerface {
  handlebackButton: ((event: GestureResponderEvent) => void) | undefined;
  forgotPasswordData: any;
  setForgotPasswordData(arg0: any): unknown;
  handleForgotPassword(email: any): unknown;
  forgotPasswordValidationSchema: any;
  loading: any;
}

const ForgotPasswordView = (props: ForgotPasswordInerface) => {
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
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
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
                <Text style={styles.headerMainText}>{strings.ForgetPassword}</Text>
              </View>
            </View>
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
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableOpacity >
  );
};

export default ForgotPasswordView;
