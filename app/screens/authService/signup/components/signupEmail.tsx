
import React from "react";
import { Keyboard, Platform, Text, Image, TouchableOpacity, View, ScrollView, KeyboardAvoidingView, FlatList, GestureResponderEvent, ListRenderItem } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import { PASSWORD_HIDE, PASSWORD_SHOW, BACK_ICON, LINE_IMAGE } from "../../../../theme/constantImages";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import DateTimePicker from "../../../../components/DateTimePicker";
import { fonts } from "../../../../theme/Fonts";

interface signUpInterface {
  handlebackButton: ((event: GestureResponderEvent) => void) | undefined;
  registrationData: any;
  setRegistrationData(arg0: any): unknown;
  handleRegistration(email: any, password: any, username: any, name: any, date: any): unknown;
  registrationValidationSchema: any;
  setShowPassword(arg0: boolean): unknown;
  showPassword: any;
  interestList: readonly any[] | null | undefined;
  handleRenderItem: ListRenderItem<any> | null | undefined;
}
const SignUpView = (props: signUpInterface) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.welcomeScreen}
      onPress={() => Keyboard.dismiss()}
    >
      <KeyboardAvoidingView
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
            <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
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
                <Formik
                  enableReinitialize
                  initialValues={{
                    email: props.registrationData.email,
                    password: props.registrationData.password,
                    username: props.registrationData.username,
                    name: props.registrationData.name,
                    date: props.registrationData.date,
                  }}
                  onSubmit={(values, action) => {
                    props.setRegistrationData({
                      ...props.registrationData,
                      email: values.email,
                      password: values.password,
                      username: values.username,
                      name: values.name,
                      date: values.date
                    });
                    props.handleRegistration(values.email, values.password, values.username, values.name, values.date);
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
                      />
                       <DateTimePicker
                        error={String(errors.date || '')}
                        renderDate={(date: any) => {
                          setFieldValue('date', date);
                          setFieldError('date', '');
                        }}
                        maximumDate={new Date()}
                        value={strings.dateofBirth}
                        isDatePicker={true}
                        renderTime={(time: any) => { }}
                        textDatePicker={'Date of birth'}
                        // isTimePicker={true}
                        pickerContainer={{
                          width: '100%',
                        }}
                      />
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
                        textInputContainer={{ paddingRight: verticalScale(50) }}
                        rightImage={!props.showPassword ? PASSWORD_HIDE : PASSWORD_SHOW}
                      />
                      <Text style={styles.selectHatText}>{strings.selectHatLabel}<Text style={styles.minInterestLabel}> {'(Min 3)'}</Text></Text>
                      <FlatList
                        data={props.interestList}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={(_item, index) => `_key${index.toString()}`}
                        contentContainerStyle={styles.listContainerStyle}
                        renderItem={props.handleRenderItem}
                      />
                      <Image style={styles.borderStyles}  source={LINE_IMAGE} />
                      <Button
                        buttonText={strings.finishLabel}
                        onPress={handleSubmit} 
                        />
                    </>
                  )}
                </Formik>
              </View>
            </ScrollView>
          </View>
        </View>

      </KeyboardAvoidingView>
    </TouchableOpacity>
  );
};

export default SignUpView;
