
import React from "react";
import { Keyboard, Platform, Text, Image, TouchableOpacity, View, ScrollView, KeyboardAvoidingView, FlatList, GestureResponderEvent, ListRenderItem, TextInput, Touchable } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import { BACK_ICON } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";

interface AddCardScreenInterface {
  loading: boolean | undefined;
  handlebackButton: ((event: GestureResponderEvent) => void) | undefined;
  cardData: any;
  setCardData(arg0: any): unknown;
  handleCardData(cardNumber:any, valid:any, cvv:any, cardholderNumber:any): unknown;
  cardDataValidationSchema: any;
}
const AddCardScreenView = (props: AddCardScreenInterface) => {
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
                    <Text style={styles.headerMainText}>{strings.addCardLabel}</Text>
                  </View>
                </View>
                <Formik
                  enableReinitialize
                  initialValues={{
                    cardNumber: props.cardData.cardNumber,
                    valid: props.cardData.valid,
                    cvv: props.cardData.cvv,
                    cardholderNumber: props.cardData.cardholderNumber,
                  }}
                  onSubmit={(values, action) => {
                    props.setCardData({
                      ...props.cardData,
                      cardNumber: values.cardNumber,
                      valid: values.valid,
                      cvv: values.cvv,
                      cardholderNumber: values.cardholderNumber,
                    });
                    props.handleCardData(values.cardNumber, values.valid, values.cvv, values.cardholderNumber);
                  }}
                  validationSchema={props.cardDataValidationSchema}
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
                        textName={strings.cardNumberLabel}
                        editable={true}
                        placeholder="Card Number"
                        keyboardType="number-pad"
                        showLeftImage={true}
                        autoCapitalize="none"
                        value={values.cardNumber}
                        onChangeText={handleChange('cardNumber')}
                        onBlur={handleBlur('cardNumber')}
                        error={String(errors.cardNumber || undefined)}
                        isError={touched.cardNumber && errors.cardNumber}
                      />
                      <View style={styles.pinCodeContainer}>
                        <View style={{ flex: 3 }}>
                          <RNTextInput
                            textName={strings.validLabel}
                            editable={true}
                            placeholder="MM/YY"
                            keyboardType="number-pad"
                            autoCapitalize="none"
                            value={values.valid}
                            mainContainerInput={{ width: '95%' }}
                            onChangeText={handleChange('valid')}
                            onBlur={handleBlur('valid')}
                            error={String(errors.valid || undefined)}
                            isError={touched.valid && errors.valid}
                          />
                        </View>
                        <View style={{ flex: 3 }}>
                          <RNTextInput
                            textName={'CVV'}
                            editable={true}
                            placeholder="CVV"
                            keyboardType="number-pad"
                            autoCapitalize="none"
                            value={values.cvv}
                            mainContainerInput={{ width: '95%' }}
                            onChangeText={handleChange('cvv')}
                            onBlur={handleBlur('cvv')}
                            error={String(errors.cvv || undefined)}
                            isError={touched.cvv && errors.cvv}
                          />
                        </View>
                      </View>
                      <RNTextInput
                        textName={strings.cardHolderNumber}
                        editable={true}
                        placeholder="Card Holder Number"
                        keyboardType="number-pad"
                        showLeftImage={true}
                        autoCapitalize="none"
                        value={values.cardholderNumber}
                        onChangeText={handleChange('cardholderNumber')}
                        onBlur={handleBlur('cardholderNumber')}
                        error={String(errors.cardholderNumber || undefined)}
                        isError={touched.cardholderNumber && errors.cardholderNumber}
                      />
                      <Button
                        buttonText={strings.addCardLabel}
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

export default AddCardScreenView;
