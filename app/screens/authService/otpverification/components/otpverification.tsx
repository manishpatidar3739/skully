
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
import OtpComponent from "../../../../components/OtpVerification";
import { fonts } from "../../../../theme/Fonts";

interface otpverificationInerface {
  handlebackButton: ((event: GestureResponderEvent) => void) | undefined;
  otpverificationData: any;
  setotpverificationData(arg0: any): unknown;
  handleotpverification(email: any): unknown;
  otpverificationValidationSchema: any;
  loading: any;
}

const OtpverificationView = (props: otpverificationInerface) => {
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
            <Text style={styles.headerMainText}>{strings.otpVerification}</Text>
          </View>
        </View>
        <Formik
          enableReinitialize
          initialValues={{
            otp: props.otpverificationData.otp,
          }}
          onSubmit={(values, action) => {
            if (values.otp.length === 4) {
              props.setotpverificationData({
                ...props.otpverificationData,
                otp: values.otp,
              });
              props.handleotpverification(values.otp);
            } else {
              action.setFieldError('otp', "");
              action.setFieldTouched('otp', true)
            }
          }}
          validationSchema={props.otpverificationValidationSchema}
        >
          {({
            handleSubmit,
            values,
            touched,
            setFieldTouched,
            setFieldValue,
            setFieldError,
            isValid
          }) => (
            <>
              <View style={{ flex: 1 }}>
                <View style={styles.otpContainer}>
                  <OtpComponent
                    code={values.otp}
                    onChangeOtpCode={(val: string) => setFieldValue("otp", val)}
                    onOtpCodeFilled={(val: string) => {
                      if (val.length === 4) {
                        setFieldError("otp", "");
                      } else {
                        setFieldTouched("otp", true);
                        setFieldError("otp", "Test message");
                      }
                    }}
                    touchedOtp={Boolean(touched.otp)}
                  />
                </View>
              </View>
              <View style={{ flex: 5, width: '100%', alignItems: 'center' }}>
                {touched.otp && values.otp.length !== 4 &&
                  <Text style={styles.error}>{strings.invalidOTPLabel}</Text>
                }
                <Button
                  buttonText={strings.verifyLabel}
                  style={{ backgroundColor: isValid && values.otp.length === 4 ? colors.primaryButtonColor : colors.secondaryGreyColor }}
                  onPress={handleSubmit}
                  loading={props.loading}
                  disabled={isValid && values.otp.length === 4 ? false : true}
                />
                <TouchableOpacity style={{ paddingTop: verticalScale(35), flexDirection: 'row', alignItems: 'center' }} >
                  <Text style={[styles.alreadySignInText, { paddingVertical: 0 }]}>{strings.didntreceiveOtp}</Text>
                  <Text style={[styles.alreadySignInText, { fontFamily: fonts.heavy, textDecorationLine: 'underline' }]}> {strings.resendOtpLabel}</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </Formik>
      </View>
    </TouchableOpacity >
  );
};

export default OtpverificationView;
