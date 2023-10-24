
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
import { fonts } from "../../../../theme/Fonts";

interface ForgotPasswordInerface {
  handlebackButton: ((event: GestureResponderEvent) => void) | undefined;
  forgotPasswordData: any;
  setForgotPasswordData(arg0: any): unknown;
  handleForgotPassword(email: any): unknown;
  forgotPasswordValidationSchema: any;
  loading: any;
}

const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
const phoneRegex = /^[0-9]{10}$/; // Assuming a 10-digit phone number format


const ForgotPasswordView = (props: ForgotPasswordInerface) => {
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
        {/* <View style={{
          width: "100%",
          height: '100%',
          alignItems: "center",
          backgroundColor: colors.secondaryThemeColor,
          borderTopLeftRadius: 15,
          borderTopRightRadius: 15,
          paddingHorizontal: verticalScale(20),
          top: verticalScale(15)
        }}> */}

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
          <View>
            <Text style={styles.descriptionTextStyle}> Simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's</Text>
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
                  textInputContainer={{ color: colors.commonWhiteColor }}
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
      {/* </View> */}
    </TouchableOpacity >
  );
};

export default ForgotPasswordView;
