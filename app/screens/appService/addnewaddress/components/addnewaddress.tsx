
import React from "react";
import { Keyboard, Platform, Text, Image, TouchableOpacity, View, ScrollView, KeyboardAvoidingView, FlatList, GestureResponderEvent, ListRenderItem, TextInput, Touchable } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import { BACK_ICON, LOCATION_POINT } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import moment from 'moment';

interface AddNewAddressInterface {
  handleMyLocation: any;
  loading: boolean | undefined;
  handlebackButton: ((event: GestureResponderEvent) => void) | undefined;
  shippingAddressData: any;
  setShippingAddressData(arg0: any): unknown;
  handleshippingAddress(fullName:any, phoneNumber:any, pinCode:any, state:any, city:any, address1:any): unknown;
  shippingAddressValidationSchema: any;
}
const AddNewAddressView = (props: AddNewAddressInterface) => {
  const formatted_date = moment(props?.shippingAddressData?.date ? props?.shippingAddressData?.date : new Date()).format('MM/DD/YYYY');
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
                    });
                    props.handleshippingAddress(values.fullName, values.phoneNumber, values.pinCode, values.state, values.city, values.address1);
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
                        value={values.fullName}
                        onChangeText={handleChange('fullName')}
                        onBlur={handleBlur('fullName')}
                        error={String(errors.fullName || undefined)}
                        isError={touched.fullName && errors.fullName}
                      />
                      <RNTextInput
                        textName={strings.phoneNumberLabel}
                        editable={true}
                        placeholder="Phone Number"
                        keyboardType="number-pad"
                        showLeftImage={true}
                        autoCapitalize="none"
                        value={values.phoneNumber}
                        onChangeText={handleChange('phoneNumber')}
                        onBlur={handleBlur('phoneNumber')}
                        error={String(errors.phoneNumber || undefined)}
                        isError={touched.phoneNumber && errors.phoneNumber}
                      />

                      <View style={styles.pinCodeContainer}>
                        <View style={{ flex: 3 }}>
                          <RNTextInput
                            textName={strings.pinCodeLabel + '*'}
                            editable={true}
                            placeholder="Pincode"
                            showLeftImage={true}
                            keyboardType="number-pad"
                            autoCapitalize="none"
                            value={values.pinCode}
                            mainContainerInput={{ width: '95%' }}
                            onChangeText={handleChange('pinCode')}
                            onBlur={handleBlur('pinCode')}
                            error={String(errors.pinCode || undefined)}
                            isError={touched.pinCode && errors.pinCode}
                          />
                        </View>
                        <TouchableOpacity onPress={props.handleMyLocation} style={[styles.mainLocationView,{bottom:touched.pinCode && errors.pinCode ? verticalScale(15) : verticalScale(2)}]}>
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
                        onBlur={handleBlur('address1')}
                        error={String(errors.address1 || undefined)}
                        isError={touched.address1 && errors.address1}
                      />
                      <RNTextInput
                        textName={strings.addressLine2}
                        editable={true}
                        placeholder="Address 2"
                        keyboardType="default"
                        showLeftImage={true}
                        autoCapitalize="none"
                      />
                      <Button
                        buttonText={strings.saveAddressLabel}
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
