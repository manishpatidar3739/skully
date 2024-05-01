
import React, { useRef } from "react";
import { Keyboard, Platform, Text, Image, TouchableOpacity, View, ScrollView, KeyboardAvoidingView, FlatList, GestureResponderEvent, ListRenderItem, TextInput, Touchable } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import { BACK_ICON, CHECKED_BOX, DOWN_ARROW_ICON, LOCATION_POINT, UN_CHECKED_BOX } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import moment from 'moment';
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";

interface AddNewAddressInterface {
  handleMyLocation: any;
  setLocalState: any;
  handleCountryCode: ((event: GestureResponderEvent) => void) | undefined;
  localState: any;
  navigationType: any;
  loading: boolean | undefined;
  handlebackButton: ((event: GestureResponderEvent) => void) | undefined;
  shippingAddressData: any;
  handleSetDefault: any;
  isDefault: any;
  selectedCountryCode: any;
  setShippingAddressData(arg0: any): unknown;
  handleshippingAddress(fullName: any, phoneNumber: any, pinCode: any, state: any, city: any, address1: any, address2: any): unknown;
  shippingAddressValidationSchema: any;
}
const AddNewAddressView = (props: AddNewAddressInterface) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.addNewAddressContain}
      onPress={() => Keyboard.dismiss()}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? "padding" : undefined}
        style={[styles.addNewAddressContain]}
      >
        <View style={styles.addNewAddressContain}>
          <View style={styles.headerContainer}>
            <Header
              HeaderText={''}
              leftImg={false}
            />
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
                    <Text style={styles.headerMainText}>{strings.addNewAddressLabel}</Text>
                  </View>
                </View>
                <Formik
                  enableReinitialize
                  initialValues={{
                    fullName: props.shippingAddressData.fullName,
                    phoneNumber: props.shippingAddressData.phoneNumber,
                    pinCode: props.shippingAddressData.pinCode,
                    state: props.shippingAddressData.state,
                    city: props.shippingAddressData.city,
                    address1: props.shippingAddressData.address1,
                    address2: props.shippingAddressData.address2,
                  }}
                  onSubmit={(values, action) => {
                    props.setShippingAddressData({
                      ...props.shippingAddressData,
                      fullName: values.fullName,
                      phoneNumber: values.phoneNumber,
                      pinCode: values.pinCode,
                      state: values.state,
                      city: values.city,
                      address1: values.address1,
                      address2: values.address2,
                    });
                    props.handleshippingAddress(values.fullName, values.phoneNumber, values.pinCode, values.state, values.city, values.address1, values.address2);
                  }}

                  validationSchema={props.shippingAddressValidationSchema}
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
                        textName={strings.fullNameLabel}
                        editable={true}
                        placeholder="Full Name"
                        keyboardType="default"
                        showLeftImage={true}
                        autoCapitalize="none"
                        textInputContainer={{ color: colors.commonWhiteColor }}
                        value={values.fullName}
                        onChangeText={(text) => {
                          handleChange('fullName')(text);
                          props.setLocalState({
                            ...props.localState,
                            fullname: text
                          })
                        }}
                        onBlur={handleBlur('fullName')}
                        error={String(errors.fullName || undefined)}
                        isError={touched.fullName && errors.fullName}
                      />
                      <View style={styles.mobileMainContainer}>
                        <Text style={styles.mobileNumberlabel}>{strings.mobileNumberLabel}</Text>
                        <View style={[styles.mainMobileContain, { borderColor: touched.phoneNumber && errors.phoneNumber ? colors.commonRedColor : colors.commonWhiteColor }]}>
                          <TouchableOpacity onPress={props.handleCountryCode} style={styles.mobileCodeView}>
                            <Text style={styles.countryCodeText}>{props?.selectedCountryCode ? props?.selectedCountryCode : '+1'}</Text>
                            <Image style={styles.countryCodeDownArrow} source={DOWN_ARROW_ICON} />
                          </TouchableOpacity>
                          <View style={[styles.mobileContainLineView, { backgroundColor: touched.phoneNumber && errors.phoneNumber ? colors.commonRedColor : colors.commonWhiteColor }]} />
                          <View style={styles.textInputMobileView}>
                            <TextInput
                              editable={true}
                              placeholder="Mobile Number"
                              keyboardType="number-pad"
                              autoCapitalize="none"
                              value={values.phoneNumber}
                              onChangeText={(text) => {
                                handleChange('phoneNumber')(text);
                                props.setLocalState({
                                  ...props.localState,
                                  phone_number: text
                                })
                              }}
                              onBlur={handleBlur('phoneNumber')}
                              style={[styles.mobileNumberTextInput,{color: colors.commonWhiteColor}]}
                              placeholderTextColor={colors.darkGreyColor}
                              selectionColor={colors.darkGreyColor}
                            />
                          </View>
                        </View>
                        {touched.phoneNumber && errors.phoneNumber &&
                          <Text style={styles.error}>{String(errors.phoneNumber || undefined)}</Text>
                        }
                      </View>

                      <View style={styles.pinCodeContainer}>
                        <View style={{ flex: 3 }}>
                          <RNTextInput
                            textName={strings.pinCodeLabel + '*'}
                            editable={true}
                            placeholder="Zipcode"
                            showLeftImage={true}
                            keyboardType="number-pad"
                            autoCapitalize="none"
                            value={values.pinCode}
                            mainContainerInput={{ width: '95%' }}
                            textInputContainer={{ color: colors.commonWhiteColor }}
                            onChangeText={handleChange('pinCode')}
                            onBlur={handleBlur('pinCode')}
                            error={String(errors.pinCode || undefined)}
                            isError={touched.pinCode && errors.pinCode}
                          />
                        </View>
                        <TouchableOpacity onPress={props.handleMyLocation} style={[styles.mainLocationView, { bottom: touched.pinCode && errors.pinCode ? verticalScale(15) : verticalScale(2) }]}>
                          <View style={{ marginVertical: 4 }}>
                            <Text style={styles.useMyLocationText}></Text>
                            <View style={styles.useMyLocationContain}>
                              <Image style={styles.locationPointImge} source={LOCATION_POINT} />
                              <Text style={styles.useMyLocationTextStyle}>{strings.useMyLocationLabel}</Text>
                            </View>
                          </View>
                        </TouchableOpacity>
                      </View>

                      <View style={styles.pinCodeContainer}>
                        <View style={{ flex: 3 }}>
                          <RNTextInput
                            textName={strings.stateLabel + '*'}
                            editable={true}
                            placeholder="State"
                            keyboardType="default"
                            autoCapitalize="none"
                            value={values.state}
                            mainContainerInput={{ width: '95%' }}
                            onChangeText={handleChange('state')}
                            onBlur={handleBlur('state')}
                            textInputContainer={{ color: colors.commonWhiteColor }}
                            error={String(errors.state || undefined)}
                            isError={touched.state && errors.state}
                          />
                        </View>
                        <View style={{ flex: 3 }}>
                          <RNTextInput
                            textName={strings.cityLabel + '*'}
                            editable={true}
                            placeholder="City"
                            keyboardType="default"
                            autoCapitalize="none"
                            value={values.city}
                            mainContainerInput={{ width: '95%' }}
                            textInputContainer={{ color: colors.commonWhiteColor }}
                            onChangeText={handleChange('city')}
                            onBlur={handleBlur('city')}
                            error={String(errors.city || undefined)}
                            isError={touched.city && errors.city}
                          />
                        </View>
                      </View>

                      <RNTextInput
                        textName={strings.addressLine1}
                        editable={true}
                        placeholder="Address 1"
                        keyboardType="default"
                        showLeftImage={true}
                        autoCapitalize="none"
                        value={values.address1}
                        onChangeText={handleChange('address1')}
                        textInputContainer={{ color: colors.commonWhiteColor }}
                        onBlur={handleBlur('address1')}
                        error={String(errors.address1 || undefined)}
                        isError={touched.address1 && errors.address1}
                      />
                      <RNTextInput
                        textName={strings.addressLine2}
                        editable={true}
                        placeholder="Address 2 (apt, unit, suite)"
                        keyboardType="default"
                        textInputContainer={{ color: colors.commonWhiteColor }}
                        showLeftImage={true}
                        autoCapitalize="none"
                        onChangeText={handleChange('address2')}
                        value={values.address2}
                      />
                      <View style={[styles.defaultAddressView]}>
                        <TouchableOpacity style={[styles.defaultAddressView]} onPress={props.handleSetDefault}>
                          <Image style={styles.checkedImage} source={props?.isDefault ? CHECKED_BOX : UN_CHECKED_BOX} />
                          <Text style={styles.defaultAddressText}>{strings.defaultAddress}</Text>
                        </TouchableOpacity>
                      </View>
                      <Button
                        buttonText={props?.navigationType == 'CreateNewAddress' ? strings.saveAddressLabel : strings.updateAddressLabel}
                        onPress={handleSubmit}
                        loading={props.loading}
                        style={{ marginTop: verticalScale(40) }}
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

export default AddNewAddressView;
