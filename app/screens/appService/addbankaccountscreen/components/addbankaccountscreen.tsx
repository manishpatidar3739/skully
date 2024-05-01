
import React, { useState } from "react";
import { Keyboard, Platform, Text, Image, TouchableOpacity, View, ScrollView, KeyboardAvoidingView, FlatList, GestureResponderEvent, ListRenderItem, TextInput, Touchable } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import { AMEX_IMAGE, BACK_ICON } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import Dropdown from "../../../../components/dropdown";

interface AddBankAccountScreenInterface {
  isLoading: boolean | undefined;
  handlebackButton: ((event: GestureResponderEvent) => void) | undefined;
  bankData: any;
  accountTypePlaceholder: any;
  setBankData(arg0: any): unknown;
  handleBankData(bankholdername: any, bankname: any, accountnumber: any, ifsccode: any): unknown;
  bankDataValidationSchema: any;
  params: any;
  setAccountType: any;
}
const AddBankAccountScreenView = (props: AddBankAccountScreenInterface) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.addCardContain}
      onPress={() => Keyboard.dismiss()}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? "padding" : undefined}
        style={[styles.addCardContain]}
      >
        <View style={styles.addCardContain}>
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
                    <Text style={styles.headerMainText}>{'Add Bank Account'}</Text>
                  </View>
                </View>
                <Formik
                  enableReinitialize
                  initialValues={{
                    bankholdername: props.bankData.bankholdername,
                    bankname: props.bankData.bankname,
                    accountnumber: props.bankData.accountnumber,
                    ifsccode: props.bankData.ifsccode,
                  }}
                  onSubmit={(values, action) => {
                    props.setBankData({
                      ...props.bankData,
                      bankholdername: values.bankholdername,
                      bankname: values.bankname,
                      accountnumber: values.accountnumber,
                      ifsccode: values.ifsccode,
                    });
                    props.handleBankData(values.bankholdername, values.bankname, values.accountnumber, values.ifsccode);
                  }}
                  validationSchema={props.bankDataValidationSchema}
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
                        textName={'Bank Holder Name'}
                        editable={true}
                        placeholder="Bank Holder Name"
                        showLeftImage={true}
                        autoCapitalize="none"
                        value={values.bankholdername}
                        onChangeText={handleChange('bankholdername')}
                        onBlur={handleBlur('bankholdername')}
                        textInputContainer={{ color: colors.commonWhiteColor }}
                        error={String(errors.bankholdername || undefined)}
                        isError={touched.bankholdername && errors.bankholdername}
                      />
                      <RNTextInput
                        textName={'Bank Name'}
                        editable={true}
                        placeholder="Bank Name"
                        showLeftImage={true}
                        autoCapitalize="none"
                        value={values.bankname}
                        onChangeText={handleChange('bankname')}
                        onBlur={handleBlur('bankname')}
                        textInputContainer={{ color: colors.commonWhiteColor }}
                        error={String(errors.bankname || undefined)}
                        isError={touched.bankname && errors.bankname}
                      />
                      <RNTextInput
                        textName={'Account Number'}
                        editable={true}
                        placeholder="Account Number"
                        showLeftImage={true}
                        autoCapitalize="none"
                        value={values.accountnumber}
                        keyboardType="number-pad"
                        onChangeText={handleChange('accountnumber')}
                        onBlur={handleBlur('accountnumber')}
                        textInputContainer={{ color: colors.commonWhiteColor }}
                        error={String(errors.accountnumber || undefined)}
                        isError={touched.accountnumber && errors.accountnumber}
                      />
                      <RNTextInput
                        textName={'IFSC'}
                        editable={true}
                        placeholder="IFSC"
                        showLeftImage={true}
                        autoCapitalize="none"
                        value={values.ifsccode}
                        onChangeText={handleChange('ifsccode')}
                        onBlur={handleBlur('ifsccode')}
                        textInputContainer={{ color: colors.commonWhiteColor }}
                        error={String(errors.ifsccode || undefined)}
                        isError={touched.ifsccode && errors.ifsccode}
                      />
                      <Dropdown
                        dropDownMainStyle={styles.dropdownContainer}
                        dropDownLabelText={'Account type'}
                        placeholder={`${props?.accountTypePlaceholder}` + ' Account'}
                        renderSelectedItem={(value: any) => {
                          props.setAccountType(value?.value)
                        }}
                        labelField={"name"}
                        isDropDownText={false}
                        placeHolderMainStyle={{ color: colors.commonWhiteColor, fontSize: verticalScale(14) }}
                        dropDownImageStyle={{ tintColor: colors.commonWhiteColor }}
                        textLabelStyle={{ color: colors.commonWhiteColor }}
                        data_list={[{ value: '01', name: 'Saving Account' }, { value: '02', name: 'Current Account' },]}
                        isMultiple={false}
                        selectedValueStyle={{ color: colors.commonWhiteColor }}
                      />
                      <Button
                        buttonText={props?.params?.navType == "isEditBank" ? 'Update Bank Details' : 'Add Bank Account'}
                        onPress={handleSubmit}
                        loading={props.isLoading}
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

export default AddBankAccountScreenView;
