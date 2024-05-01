
import React from "react";
import { Keyboard, Platform, Text, Image, TouchableOpacity, View, ScrollView, KeyboardAvoidingView, FlatList, GestureResponderEvent, ListRenderItem, TextInput, Touchable } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import { PASSWORD_HIDE, PASSWORD_SHOW, BACK_ICON, DOWN_ARROW_ICON } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import DateTimePicker from "../../../../components/DateTimePicker";
import moment from 'moment';
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";

interface signUpInterface {
  handleCountryCode: ((event: GestureResponderEvent) => void) | undefined;
  loading: boolean | undefined;
  handlebackButton: ((event: GestureResponderEvent) => void) | undefined;
  registrationData: any;
  setRegistrationData(arg0: any): unknown;
  handleRegistration:any;
  registrationValidationSchema: any;
  registrationSSOValidationSchema: any;
  setShowPassword(arg0: boolean): unknown;
  showPassword: any;
  setShowConfirmPassword(arg0: boolean): unknown;
  selectedCountryCode: any;
  params: any;
  showConfirmPassword: any;
}
const SignUpView = (props: signUpInterface) => {
  // const formatted_date = moment(props?.registrationData?.date ? props?.registrationData?.date : new Date()).format('MM/DD/YYYY');

  const formatted_date = moment(props?.registrationData?.date ? props?.registrationData?.date : new Date()).format('MM/DD/YYYY');
  const momentDate = moment(formatted_date, 'MM/DD/YYYY');
  const javascriptDate = momentDate.toDate();
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.welcomeScreen}
      onPress={() => Keyboard.dismiss()}
    >
      <KeyboardAvoidingView
          {...(Platform.OS === 'ios' && { behavior: 'padding' })}
      // keyboardVerticalOffset={Platform.select({ios: 0, android: 500})}
        behavior={Platform.OS === 'ios' ? "padding" : undefined}
        style={[styles.welcomeScreen]}
      >
        <View style={styles.welcomeScreen}>
          <View style={styles.headerContainer}>
            <Header
              HeaderText={''}
              leftImg={false} />
          </View>
          <View style={styles.secondContainer}>
            <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
              <View style={styles.scrollContainer} onStartShouldSetResponder={() => true}>
                <View style={styles.backIconContainer}>
                  <View style={styles.headerImageView}>
                    <TouchableOpacity onPress={props.handlebackButton}>
                      <Image style={styles.backIconStyle} source={BACK_ICON} />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.headerTextView}>
                    <Text style={styles.headerMainText}>{strings.SignUpLabel}</Text>
                  </View>
                </View>
               {props?.params?.isFromProvider ?
               <Formik
               enableReinitialize
               initialValues={{
                 email: props.registrationData.email,
                 username: props.registrationData.username,
                 name: props.registrationData.name,
                 date: props.registrationData.date,
                 mobileNumber: props.registrationData.mobileNumber,
               }}
               onSubmit={(values, action) => {
                 props.setRegistrationData({
                   ...props.registrationData,
                   email: values.email,
                   username: values.username,
                   name: values.name,
                   date: values.date,
                   mobileNumber: values.mobileNumber,
                 });
                 props.handleRegistration(values.email,values.username, values.name, values.date, values.mobileNumber);
               }}
               validationSchema={props.registrationSSOValidationSchema}
             >
               {({
                 handleChange,
                 handleBlur,
                 handleSubmit,
                 values,
                 errors,
                 touched,
                 isValid,
                 setFieldValue,
                 setFieldError,
                 setFieldTouched,
               }) => (
                 <>
               <View>

               </View>
               <RNTextInput
                     textName={strings.nameLabel}
                     editable={props?.params?.isAppleProvider ? false : true}
                     placeholder="Name"
                     keyboardType="default"
                     showLeftImage={true}
                     autoCapitalize="none"
                     value={values.name}
                     onChangeText={handleChange('name')}
                     onBlur={handleBlur('name')}
                     error={String(errors.name || undefined)}
                     mainContainerInput={{ backgroundColor: props?.params?.isAppleProvider ? '#c9c9c725': 'transparent' }}
                     isError={touched.name && errors.name}
                     textInputContainer={{ color: colors.commonWhiteColor }}
                   />
                 {props?.params?.isAppleProvider && <RNTextInput
                     textName={strings.Email}
                     editable={props?.params?.isAppleProvider ? false : true}
                     placeholder="name@school.edu"
                     keyboardType="default"
                     showLeftImage={true}
                     autoCapitalize="none"
                     textInputContainer={{ color: colors.commonWhiteColor }}
                     value={values.email}
                     onChangeText={handleChange('email')}
                     onBlur={handleBlur('email')}
                     mainContainerInput={{ backgroundColor:'#c9c9c725' }}
                     error={String(errors.email || undefined)}
                     isError={touched.email && errors.email}
                   />}
                   <RNTextInput
                     textName={strings.userNameLabel}
                     editable={true}
                     placeholder="User name"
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
                    {/* <DateTimePicker
                       error={touched.date ? String(errors.date || '') : ""}
                       selectedDateStyle={{ color: values?.date ? colors.commonWhiteColor : colors.darkGreyColor }}
                       renderDate={(date: any) => {
                         setFieldValue('date', date);
                         setFieldTouched('date', false, true);
                         setFieldError('date', undefined);
                       }}
                       handleCancel={() => {
                         setFieldError('date', '');
                         setFieldTouched('date', true, true)
                       }}
                       notValidWithFormik={false}
                       maximumDate={new Date()}
                       value={props?.registrationData?.date ? moment(props?.registrationData?.date).format('MM/DD/YYYY') : strings.dateofBirth}
                       isDatePicker={true}
                       selecteddate={formatted_date ? javascriptDate : new Date()}
                       renderTime={(time: any) => { }}
                       textDatePicker={'Date of birth'}
                       pickerContainer={{
                         width: '100%',
                       }}
                     /> */}
                 {props?.params?.isGoogleProvider &&  <RNTextInput
                     textName={strings.Email}
                     editable={true}
                     placeholder="name@school.edu"
                     keyboardType="default"
                     showLeftImage={true}
                     autoCapitalize="none"
                     textInputContainer={{ color: colors.commonWhiteColor }}
                     value={values.email}
                     onChangeText={handleChange('email')}
                     onBlur={handleBlur('email')}
                     mainContainerInput={{ }}
                     error={String(errors.email || undefined)}
                     isError={touched.email && errors.email}
                   />}
                   <View style={styles.mobileMainContainer}>
                     <Text style={styles.mobileNumberlabel}>{strings.mobileNumberLabel}</Text>
                     <View style={[styles.mainMobileContain,{borderColor:touched.mobileNumber && errors.mobileNumber ? colors.commonRedColor : colors.commonWhiteColor}]}>
                       <TouchableOpacity onPress={props.handleCountryCode} style={styles.mobileCodeView}>
                         <Text style={styles.countryCodeText}>{props?.selectedCountryCode ? props?.selectedCountryCode : '+91'}</Text>
                         <Image style={styles.countryCodeDownArrow} source={DOWN_ARROW_ICON} />
                       </TouchableOpacity>
                       <View style={[styles.mobileContainLineView,{ backgroundColor: touched.mobileNumber && errors.mobileNumber ? colors.commonRedColor : colors.commonWhiteColor }]} />
                       <View style={styles.textInputMobileView}>
                         <TextInput
                           editable={true}
                           placeholder="Mobile Number"
                           keyboardType="number-pad"
                           autoCapitalize="none"
                           value={values.mobileNumber}
                           onChangeText={handleChange('mobileNumber')}
                           onBlur={handleBlur('mobileNumber')}
                           style={[styles.mobileNumberTextInput,{color: colors.commonWhiteColor}]}
                           placeholderTextColor={colors.darkGreyColor}
                           selectionColor={colors.darkGreyColor}
                         />
                       </View>
                     </View>
                     {touched.mobileNumber  && errors.mobileNumber &&
                     <Text style={styles.error}>{String(errors.mobileNumber || undefined)}</Text>
                     }
                   </View>
                   <Button
                     buttonText={strings.nextLabel}
                     onPress={handleSubmit}
                     loading={props.loading}
                     style={{ marginTop: verticalScale(40) }}
                   />
                 </>
               )}
             </Formik>
               : 
               <Formik
                  enableReinitialize
                  initialValues={{
                    email: props.registrationData.email,
                    password: props.registrationData.password,
                    username: props.registrationData.username,
                    name: props.registrationData.name,
                    date: props.registrationData.date,
                    confirmPassword: props.registrationData.confirmPassword,
                    mobileNumber: props.registrationData.mobileNumber,
                  }}
                  onSubmit={(values, action) => {
                    props.setRegistrationData({
                      ...props.registrationData,
                      email: values.email,
                      password: values.password,
                      username: values.username,
                      name: values.name,
                      date: values.date,
                      confirmPassword: values.confirmPassword,
                      mobileNumber: values.mobileNumber,
                    });
                    props.handleRegistration(values.email, values.password, values.username, values.name, values.date, values.confirmPassword, values.mobileNumber);
                  }}
                  validationSchema={props.registrationValidationSchema}
                >
                  {({
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    values,
                    errors,
                    touched,
                    isValid,
                    setFieldValue,
                    setFieldError,
                    setFieldTouched,
                  }) => (
                    <>
                      <RNTextInput
                        textName={strings.nameLabel}
                        editable={true}
                        placeholder="Name"
                        keyboardType="default"
                        showLeftImage={true}
                        autoCapitalize="none"
                        value={values.name}
                        onChangeText={handleChange('name')}
                        onBlur={handleBlur('name')}
                        error={String(errors.name || undefined)}
                        isError={touched.name && errors.name}
                        textInputContainer={{ color: colors.commonWhiteColor }}
                      />
                      <RNTextInput
                        textName={strings.userNameLabel}
                        editable={true}
                        placeholder="User name"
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
                       {/* <DateTimePicker
                          error={touched.date ? String(errors.date || '') : ""}
                          selectedDateStyle={{ color: values?.date ? colors.commonWhiteColor : colors.darkGreyColor }}
                          renderDate={(date: any) => {
                            setFieldValue('date', date);
                            setFieldTouched('date', false, true);
                            setFieldError('date', undefined);
                          }}
                          handleCancel={() => {
                            setFieldError('date', '');
                            setFieldTouched('date', true, true)
                          }}
                          notValidWithFormik={false}
                          maximumDate={new Date()}
                          value={props?.registrationData?.date ? moment(props?.registrationData?.date).format('MM/DD/YYYY') : strings.dateofBirth}
                          isDatePicker={true}
                          selecteddate={formatted_date ? javascriptDate : new Date()}
                          renderTime={(time: any) => { }}
                          textDatePicker={'Date of birth'}
                          pickerContainer={{
                            width: '100%',
                          }}
                        /> */}
                      <RNTextInput
                        textName={strings.Email}
                        editable={true}
                        placeholder="name@school.edu"
                        keyboardType="default"
                        showLeftImage={true}
                        autoCapitalize="none"
                        textInputContainer={{ color: colors.commonWhiteColor }}
                        value={values.email}
                        onChangeText={handleChange('email')}
                        onBlur={handleBlur('email')}
                        error={String(errors.email || undefined)}
                        isError={touched.email && errors.email}
                      />
                      <View style={styles.mobileMainContainer}>
                        <Text style={styles.mobileNumberlabel}>{strings.mobileNumberLabel}</Text>
                        <View style={[styles.mainMobileContain,{borderColor:touched.mobileNumber && errors.mobileNumber ? colors.commonRedColor : colors.commonWhiteColor}]}>
                          <TouchableOpacity onPress={props.handleCountryCode} style={styles.mobileCodeView}>
                            <Text style={styles.countryCodeText}>{props?.selectedCountryCode ? props?.selectedCountryCode : '+91'}</Text>
                            <Image style={styles.countryCodeDownArrow} source={DOWN_ARROW_ICON} />
                          </TouchableOpacity>
                          <View style={[styles.mobileContainLineView,{ backgroundColor: touched.mobileNumber && errors.mobileNumber ? colors.commonRedColor : colors.commonWhiteColor }]} />
                          <View style={styles.textInputMobileView}>
                            <TextInput
                              editable={true}
                              placeholder="Mobile Number"
                              keyboardType="number-pad"
                              autoCapitalize="none"
                              value={values.mobileNumber}
                              onChangeText={handleChange('mobileNumber')}
                              onBlur={handleBlur('mobileNumber')}
                              style={[styles.mobileNumberTextInput,{color: colors.commonWhiteColor}]}
                              placeholderTextColor={colors.darkGreyColor}
                              selectionColor={colors.darkGreyColor}
                            />
                          </View>
                        </View>
                        {touched.mobileNumber  && errors.mobileNumber &&
                        <Text style={styles.error}>{String(errors.mobileNumber || undefined)}</Text>
                        }
                      </View>
                      <RNTextInput
                        textName={strings.Password}
                        editable={true}
                        placeholder="Min 8 alpha numeric"
                        keyboardType="default"
                        onChangeText={handleChange('password')}
                        onBlur={handleBlur('password')}
                        value={values.password}
                        error={String(errors.password || undefined)}
                        isError={touched.password && errors.password}
                        showRightImage={true}
                        handleRightImage={() => props.setShowPassword(!props.showPassword)}
                        secureTextEntry={!props.showPassword}
                        rightIconStyle={{ tintColor: colors.commonWhiteColor }}
                        textInputContainer={{ paddingRight: verticalScale(50),color: colors.commonWhiteColor  }}
                        rightImage={!props.showPassword ? PASSWORD_HIDE : PASSWORD_SHOW}
                      />
                      <RNTextInput
                        textName={strings.confirmNewPasswordLabel}
                        editable={true}
                        placeholder="Min 8 alpha numeric"
                        keyboardType="default"
                        onChangeText={handleChange('confirmPassword')}
                        onBlur={handleBlur('confirmPassword')}
                        value={values.confirmPassword}
                        error={String(errors.confirmPassword || undefined)}
                        isError={touched.confirmPassword && errors.confirmPassword}
                        showRightImage={true}
                        handleRightImage={() => props.setShowConfirmPassword(!props.showConfirmPassword)}
                        secureTextEntry={!props.showConfirmPassword}
                        rightIconStyle={{ tintColor: colors.commonWhiteColor }}
                        textInputContainer={{ paddingRight: verticalScale(50),color: colors.commonWhiteColor }}
                        rightImage={!props.showConfirmPassword ? PASSWORD_HIDE : PASSWORD_SHOW}
                      />
                      <Button
                        buttonText={strings.nextLabel}
                        onPress={handleSubmit}
                        loading={props.loading}
                        style={{ marginTop: verticalScale(40) }}
                      />
                    </>
                  )}
                </Formik>}
              </View>
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableOpacity>
  );
};

export default SignUpView;
