import React, { Fragment } from "react";
import { Image, Text, TouchableOpacity, View, ScrollView, KeyboardAvoidingView, Keyboard, Platform, GestureResponderEvent, TextInput, ImageBackground } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { colors } from "../../../../theme/colors";
import { BACKGROUND_PROFILE_IMAGE, BACK_ICON, BANNER_EDIT, DOWN_ARROW_ICON, EDIT_ICON, ICON_WARNING, LINE_IMAGE, NO_IMAGE_PROFILE, USER_ICON, USER_ICON_TAB_BAR } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import Button from "../../../../components/Button";
import { Formik } from "formik";
import DateTimePicker from "../../../../components/DateTimePicker";
import moment from "moment";
import RNTextInput from "../../../../components/Input/RNTextInput";
import Header from "../../../../components/Header";
import FormImagePicker from "../../../../components/ImagePicker/ImagePicker";
import { BASEURL } from "../../../../services/config";
import { fonts } from "../../../../theme/Fonts";
import ImageLoader from "../../../../components/ImageLoader/imageloader";

interface editProfileInterface {
  handleVerifyOtp(mobileNumber: any): void;
  setImagePickerData(source: any): unknown;
  setBannerPickerData(source: any): unknown;
  bioData: string | undefined;
  handleBioData(e: string): void;
  formattedNumber: any;
  bannerPicker: any;
  handleDeleteAccount: any;
  handleCountryCode: ((event: GestureResponderEvent) => void) | undefined;
  selectedCountryCode: any;
  setImagePicker(uri: any): unknown;
  setBannerPicker(uri: any): unknown;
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
        <View style={styles.mainImageView}>
          <Image
            source={{ uri: props?.imagePicker }}
            style={styles.imageSelectedStyle}
          />
        </View>
      )
    } else {
      return (
        props?.userProfileData.profile_picture_url ?
          <View style={styles.mainImageView}>
              <ImageLoader mainImageStyle={styles.imageSelectedStyle}  source={{ uri: props?.userProfileData.profile_picture_url }} />
          </View>
          :
          <View style={styles.mainImageView}>
            <Image
              style={[styles.imageSelectedStyle]}
              source={NO_IMAGE_PROFILE}
            />
          </View>
      )
    }
  };
  const formatted_date = moment(props?.userProfileData?.date ? props?.userProfileData?.date : new Date()).format('MM/DD/YYYY');
  const momentDate = moment(formatted_date, 'MM/DD/YYYY');
  const javascriptDate = momentDate.toDate();
  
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
              HeaderText={strings.myaccountLabel}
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
              <View style={[styles.mainContainer, {}]} onStartShouldSetResponder={() => true}>
                <View style={{ flex: 3 }}>
                  <FormImagePicker
                    onImageChange={(source: any) => {
                      props?.setBannerPicker(source.uri);
                      props?.setBannerPickerData(source);
                    }}
                    isBackgroundImage={true}
                    showPreview={true}
                    renderTrigger={(selectImg: any) =>
                      <>
                        <View>
                          <ImageBackground resizeMode="cover" source={{ uri: props.bannerPicker ? props.bannerPicker : props?.userProfileData.banner_picture_url }} style={styles.imageBackGroundStyle}>
                            <TouchableOpacity onPress={() => selectImg()} style={{ position: 'absolute', right: verticalScale(20), top: verticalScale(20) }}>
                              <Image style={{ width: verticalScale(25), height: verticalScale(25) }} source={BANNER_EDIT} />
                            </TouchableOpacity>
                            <View style={{ position: 'absolute', bottom: '-30%' }}>
                              <FormImagePicker
                                onImageChange={(source: any) => {
                                  props?.setImagePicker(source.uri);
                                  props?.setImagePickerData(source);
                                }}
                                showPreview={true}
                                renderTrigger={(selectImg: any) =>
                                  <>
                                    <View>
                                      {renderFileUri()}
                                      <TouchableOpacity
                                        onPress={() => selectImg()}
                                        style={{ alignItems: 'center', justifyContent: 'center', position: 'absolute', right: 15, bottom: 10 }}>
                                        <Image resizeMode="contain" style={{ width: verticalScale(30), height: verticalScale(30) }} source={EDIT_ICON} />
                                      </TouchableOpacity>
                                    </View>
                                  </>
                                }
                              />
                            </View>
                          </ImageBackground>

                        </View>
                      </>
                    }
                  />

                </View>

                <View style={{ flex: 3, paddingHorizontal: verticalScale(20), marginTop: '18%' }}>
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
                          selecteddate={formatted_date ? javascriptDate : new Date()}
                          renderTime={(time: any) => { }}
                          textDatePicker={'Date of birth'}
                          MainCalenderIcon={{ tintColor: colors.darkGreyColor }}
                          selectedDateStyle={{ color: colors.blackCommonColor }}
                          pickerContainer={{
                            width: '100%',
                          }}
                        />
                        <View style={styles.mobileMainContainer}>
                          <Text style={styles.mobileNumberlabel}>{strings.mobileNumberLabel}</Text>
                          <View style={[styles.mainMobileContain, { borderColor: touched.mobileNumber && errors.mobileNumber ? colors.commonRedColor : colors.darkGreyColor }]}>
                            <TouchableOpacity onPress={props?.handleCountryCode} style={styles.mobileCodeView}>
                              <Text style={styles.countryCodeText}>{props?.selectedCountryCode !== "null" && props?.selectedCountryCode ? props?.selectedCountryCode : '+1'}</Text>
                              <Image style={[styles.countryCodeDownArrow, { tintColor: colors.blackCommonColor }]} source={DOWN_ARROW_ICON} />
                            </TouchableOpacity>
                            <View style={[styles.mobileContainLineView, { backgroundColor: touched.mobileNumber && errors.mobileNumber ? colors.commonRedColor : colors.darkGreyColor }]} />
                            <View style={styles.textInputMobileView}>
                              <View style={{ flex: 5.3 }}>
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
                              <View style={{ flex: 0.7 }}>
                                {props?.formattedNumber ? props?.userProfileData?.has_phone_verified ?
                                <View>
                                  <Text style={{color:colors?.greenLabelColor,fontFamily:fonts.light,fontSize:verticalScale(8)}}>Verified</Text>
                                  </View>
                                :
                                  <TouchableOpacity onPress={() => props.handleVerifyOtp(values)}>
                                    <Image style={{
                                      width: verticalScale(25),
                                      height: verticalScale(25),
                                    }} source={ICON_WARNING} />
                                  </TouchableOpacity>: null
                                }
                              </View>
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
                  {/* <Button
                    buttonText={strings.verifyAccountLabel}
                    onPress={props?.handleVerifyAccount}
                    buttonType={'tertiary'}
                    leftBtnImage={true}
                    leftIconImage={ICON_WARNING}
                  /> */}
                </View>

              </View>
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableOpacity>
  );
};
export default EditProfileView;
