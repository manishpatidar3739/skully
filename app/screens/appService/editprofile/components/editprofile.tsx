import React, { Fragment } from "react";
import { Image, Text, TouchableOpacity, View, ScrollView, KeyboardAvoidingView, Keyboard, Platform, GestureResponderEvent, TextInput } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { colors } from "../../../../theme/colors";
import { BACK_ICON, DOWN_ARROW_ICON, LINE_IMAGE, NO_IMAGE_PROFILE, USER_ICON, USER_ICON_TAB_BAR } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import Button from "../../../../components/Button";
import { Formik } from "formik";
import DateTimePicker from "../../../../components/DateTimePicker";
import moment from "moment";
import RNTextInput from "../../../../components/Input/RNTextInput";
import Header from "../../../../components/Header";
import FormImagePicker from "../../../../components/ImagePicker/ImagePicker";
import { BASEURL } from "../../../../services/config";

interface editProfileInterface {
  setImagePickerData(source: any): unknown;
  bioData: string | undefined;
  handleBioData(e: string): void;
  handleDeleteAccount: any;
  handleCountryCode: ((event: GestureResponderEvent) => void) | undefined;
  selectedCountryCode: any;
  setImagePicker(uri: any): unknown;
  imagePicker: any;
  setUserProfileData(arg0: any): unknown;
  handleEditProfile(email: any, username: any, name: any, date: any, mobileNumber: number): unknown;
  editProfileSchema: any;
  userProfileData: any;
  loading: boolean | undefined;
  handleUpdatePassword: ((event: GestureResponderEvent) => void) | undefined;
  handleVerifyAccount: ((event: GestureResponderEvent) => void) | undefined;
}

const EditProfileView = (props: editProfileInterface) => {

  const renderFileUri = () => {
    if (props?.imagePicker) {
      return (
        <Image
          source={{ uri: props?.imagePicker }}
          style={styles.imageSelectedStyle}
        />
      )
    } else {
      return (
        props?.userProfileData.profile_picture ?
          <Fragment>
            <Image
              source={{ uri: BASEURL + props?.userProfileData.profile_picture }}
              style={styles.imageSelectedStyle}
            />
          </Fragment>
          :
          <Fragment>
            <Image
              style={[styles.imageSelectedStyle]}
              source={NO_IMAGE_PROFILE}
            />
          </Fragment>
      )
    }
  };
  const formatted_date = moment(props?.userProfileData?.date ? props?.userProfileData?.date : new Date()).format('MM/DD/YYYY');

  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.mainContainer}
      onPress={() => Keyboard.dismiss()}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? "padding" : undefined}
        style={[styles.mainContainer]}
      >
        <View style={styles.mainContainer}>
          <View style={styles.headerContainer}>
            <Header
              HeaderText={strings.accountLabel}
              leftImg={BACK_ICON}
              isRightHeaderText={true}
              isGoBack={true}
              onPressRightImage={props?.handleDeleteAccount}
              headerRightText={strings.deleteLabel}
              headerRightTextStyle={{ color: colors.primaryRedColor, fontSize: verticalScale(15) }}
            />
          </View>
          <View style={styles.secondContainer}>
            <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
              <View style={[styles.mainContainer, { paddingHorizontal: verticalScale(20) }]} onStartShouldSetResponder={() => true}>
                <View style={{ alignItems: 'center' }}>
                  <FormImagePicker
                    onImageChange={(source: any) => {
                      props?.setImagePicker(source.uri);
                      props?.setImagePickerData(source);
                    }}
                    showPreview={true}
                    renderTrigger={(selectImg: any) => 
                      <>
                       {renderFileUri() }
                      <TouchableOpacity
                      onPress={() => selectImg()} style={{ marginTop: verticalScale(10) }}>
                      <Text style={styles.changePictureText}>{strings.changePicture}</Text>
                    </TouchableOpacity>
                      </>
                    }
                  />
                </View>
                <Formik
                  enableReinitialize
                  initialValues={{
                    email: props?.userProfileData.email,
                    username: props?.userProfileData.username,
                    name: props?.userProfileData.name,
                    date: props?.userProfileData.date,
                    mobileNumber: props?.userProfileData.mobileNumber,
                  }}
                  onSubmit={(values, action) => {
                    props?.setUserProfileData({
                      ...props?.userProfileData,
                      email: values.email,
                      username: values.username,
                      name: values.name,
                      date: values.date,
                      mobileNumber: values.mobileNumber,
                    });
                    props?.handleEditProfile(values.email, values.username, values.name, values.date, values.mobileNumber);
                  }}
                  validationSchema={props?.editProfileSchema}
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
                        maxLength={25}
                        notValidWithFormik={true}
                        onChangeText={handleChange('name')}
                        onBlur={handleBlur('name')}
                        error={String(errors.name || undefined)}
                        isError={touched.name && errors.name}
                        textStylelabel={{ color: colors.commonGreyColor }}
                        textInputContainer={{ color: colors.blackCommonColor }}
                      />
                      <RNTextInput
                        textName={strings.userNameLabel}
                        editable={true}
                        placeholder="User name"
                        keyboardType="default"
                        showLeftImage={true}
                        autoCapitalize="none"
                        maxLength={15}
                        value={values.username}
                        notValidWithFormik={true}
                        onChangeText={handleChange('username')}
                        onBlur={handleBlur('username')}
                        error={String(errors.username || undefined)}
                        isError={touched.username && errors.username}
                        textStylelabel={{ color: colors.commonGreyColor }}
                        textInputContainer={{ color: colors.blackCommonColor }}
                      />
                      <RNTextInput
                        textName={strings.Email}
                        editable={true}
                        textInputContainer={{ color: colors.blackCommonColor }}
                        placeholder="name@school.edu"
                        keyboardType="default"
                        maxLength={100}
                        showLeftImage={true}
                        autoCapitalize="none"
                        value={values.email}
                        notValidWithFormik={true}
                        onChangeText={handleChange('email')}
                        onBlur={handleBlur('email')}
                        error={String(errors.email || undefined)}
                        isError={touched.email && errors.email}
                        textStylelabel={{ color: colors.commonGreyColor }}
                      />
                      <DateTimePicker
                        error={touched.date ? String(errors.date || '') : ""}
                        renderDate={(date: any) => {
                          setFieldValue('date', date);
                          setFieldTouched('date', false, true);
                          setFieldError('date', undefined);
                        }}
                        handleCancel={() => {
                          setFieldError('date', '');
                          setFieldTouched('date', true, true)
                        }}
                        textlabelStyle={{ color: colors.commonGreyColor }}
                        notValidWithFormik={true}
                        maximumDate={new Date()}
                        value={props?.userProfileData?.date ? moment(props?.userProfileData?.date).format('MM/DD/YYYY') : strings.dateofBirth}
                        isDatePicker={true}
                        selecteddate={formatted_date ? new Date(formatted_date) :new Date()}
                        renderTime={(time: any) => { }}
                        textDatePicker={'Date of birth'}
                        MainCalenderIcon={{ tintColor: colors.darkGreyColor }}
                        selectedDateStyle={{ color:colors.blackCommonColor }}
                        pickerContainer={{
                          width: '100%',
                        }}
                      />
                      <View style={styles.mobileMainContainer}>
                        <Text style={styles.mobileNumberlabel}>{strings.mobileNumberLabel}</Text>
                        <View style={[styles.mainMobileContain, { borderColor: touched.mobileNumber && errors.mobileNumber ? colors.commonRedColor : colors.darkGreyColor }]}>
                          <TouchableOpacity onPress={props?.handleCountryCode} style={styles.mobileCodeView}>
                            <Text style={styles.countryCodeText}>{props?.selectedCountryCode ? props?.selectedCountryCode : '+91'}</Text>
                            <Image style={[styles.countryCodeDownArrow, { tintColor: colors.blackCommonColor }]} source={DOWN_ARROW_ICON} />
                          </TouchableOpacity>
                          <View style={[styles.mobileContainLineView, { backgroundColor: touched.mobileNumber && errors.mobileNumber ? colors.commonRedColor : colors.darkGreyColor }]} />
                          <View style={styles.textInputMobileView}>
                            <TextInput
                              editable={true}
                              placeholder="Mobile Number"
                              keyboardType="number-pad"
                              autoCapitalize="none"
                              value={values.mobileNumber}
                              onChangeText={handleChange('mobileNumber')}
                              onBlur={handleBlur('mobileNumber')}
                              style={styles.mobileNumberTextInput}
                              placeholderTextColor={colors.darkGreyColor}
                              selectionColor={colors.darkGreyColor}
                            />
                          </View>
                        </View>
                        {errors.mobileNumber &&
                          <Text style={styles.error}>{String(errors.mobileNumber || undefined)}</Text>
                        }
                      </View>
                      <RNTextInput
                        textName={strings.bioLabel}
                        editable={true}
                        textInputContainer={styles.bioMainStyle}
                        placeholder="Bio..."
                        keyboardType="default"
                        showLeftImage={false}
                        autoCapitalize="none"
                        value={props?.bioData}
                        onChangeText={(e) => props?.handleBioData(e)}
                        notValidWithFormik={true}
                        multiline={true}
                        textStylelabel={{ color: colors.commonGreyColor }}
                      />

                      <Button
                        buttonText={strings.saveLabel}
                        onPress={handleSubmit}
                        loading={props?.loading}
                        style={{ marginTop: verticalScale(10) }}
                      />
                    </>
                  )}
                </Formik>
                <Image style={styles.borderStyles} source={LINE_IMAGE} />

                <Button
                  buttonText={strings.changePasswordLabel}
                  onPress={props?.handleUpdatePassword}
                  buttonType={'tertiary'}
                />
                <Button
                  buttonText={strings.verifyAccountLabel}
                  onPress={props?.handleVerifyAccount}
                  buttonType={'tertiary'}
                />
              </View>
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableOpacity>
  );
};
export default EditProfileView;
