
import React from "react";
import { Keyboard, ScrollView, Platform, TouchableOpacity, Text, View, KeyboardAvoidingView, TouchableWithoutFeedback, Image } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import { Formik } from "formik";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import Header from "../../../../components/Header";
import { BACK_ICON } from "../../../../theme/constantImages";
import { GestureResponderEvent } from "react-native-modal";
import OtpComponent from "../../../../components/OtpVerification";
import { fonts } from "../../../../theme/Fonts";

interface otpverificationInerface {
  timer: any;
  startTimer: ((event: GestureResponderEvent) => void) | undefined;
  isTimerRunning: any;
  formatTime(timer: any): React.ReactNode;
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
                  loading={props.loading}
                  onPress={handleSubmit}
                  buttonText={strings.verifyLabel} />

                <View style={{ height: verticalScale(20), marginTop: verticalScale(10) }}>
                  {props.isTimerRunning && <Text style={{ textDecorationLine: 'none', color: colors.commonWhiteColor, fontFamily: fonts.heavy, fontSize: verticalScale(16) }}> {props.formatTime(props.timer)}</Text>}
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }} >
                  <Text style={[styles.alreadySignInText, { paddingVertical: 0 }]}>{strings.didntreceiveOtp}</Text>
                  <TouchableOpacity disabled={props.isTimerRunning ? true : false} onPress={props.startTimer} style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={[styles.alreadySignInText, { fontFamily: fonts.heavy, textDecorationLine: 'underline', opacity: props.isTimerRunning ? 0.4 : 1 }]}> {strings.resendOtpLabel}</Text>
                  </TouchableOpacity>
                </View>
                <Text style={{
                  paddingVertical: 0, 
                  color: colors.commonWhiteColor,
                  fontSize: verticalScale(13),
                  paddingTop:verticalScale(20)
                }}>{'If you do not see our email in your inbox, Please check your "junk mail" folder or "spam" folder'}</Text>
              </View>
            </>
          )}
        </Formik>
      </View>
    </TouchableOpacity >
  );
};

export default OtpverificationView;
