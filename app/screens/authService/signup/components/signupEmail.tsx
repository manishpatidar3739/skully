
import React from "react";
import { Keyboard, Platform, TouchableOpacity, View, ScrollView, KeyboardAvoidingView, FlatList } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import { PASSWORD_HIDE, PASSWORD_SHOW } from "../../../../theme/constantImages";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import DateTimePicker from "../../../../components/DateTimePicker";

const SignUpView = (props: any) => {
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
              isGoBack={true}
            />
          </View>
          <View style={styles.secondContainer}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
              <View style={styles.scrollContainer} onStartShouldSetResponder={() => true}>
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
                        placeholderTextColor={colors.bluePrimary}
                        error={String(errors.username || undefined)}
                        isError={touched.username && errors.username}
                      />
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
                        placeholderTextColor={colors.bluePrimary}
                        error={String(errors.name || undefined)}
                        isError={touched.name && errors.name}
                      />
                      <DateTimePicker
                        error={String(errors.date || '')}
                        renderDate={(date: any) => {
                          setFieldValue('date', date);
                          setFieldError('date', '');
                          // handleChange('date')(date);
                        }
                        }
                        maximumDate={new Date()}
                        value={strings.dateofBirth}
                        isDatePicker={true}
                        renderTime={(time: any) => { }}
                        textDatePicker={'Date of birth'}
                        pickerContainer={{
                          height: 55,
                          width: '100%',
                        }}
                      />
                      <FlatList
                        data={props.interestList}
                        keyExtractor={(_item, index) => `_key${index.toString()}`}
                        contentContainerStyle={styles.listContainerStyle}
                        renderItem={props.handleRenderItem}
                      />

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
