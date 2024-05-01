
import React, { useState } from "react";
import { Keyboard, Platform, Text, Image, TouchableOpacity, View, ScrollView, KeyboardAvoidingView, FlatList, GestureResponderEvent, ListRenderItem, TextInput, Touchable } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import { AMEX_IMAGE, BACK_ICON, DISCOVER_IMAGE, HAT1_IMAGE, HAT4_IMAGE, MASTERCARD_IMAGE, VISA_IMAGE } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";

interface AddCardScreenInterface {
  isLoading: boolean | undefined;
  handlebackButton: ((event: GestureResponderEvent) => void) | undefined;
  cardData: any;
  setCardData(arg0: any): unknown;
  handleCardData(cardNumber: any, valid: any, cvv: any, cardholdername: any): unknown;
  cardDataValidationSchema: any;
  params: any;
}
const AddCardScreenView = (props: AddCardScreenInterface) => {
  const [cardImage, setCardImage] = useState(null);

 // Create a function to recognize the card type based on the card number
 const recognizeCardType = (cardNumber:any) => {
  // Implement your card recognition logic here
  // You can use regex or a library to detect the card type
  if (/^4\d{15}$/.test(cardNumber)) {
    return 'VISA';
  } else if (/^5\d{15}$/.test(cardNumber)) {
    return 'MASTERCARD';
  } else if (/^3\d{14}$/.test(cardNumber)) {
    return 'AMEX'; // American Express
  } else if (/^6\d{15}$/.test(cardNumber)) {
    return 'DISCOVER';
  }
  return 'UNKNOWN';
  // Add more card type recognition as needed
};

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
                    cardholdername: props.cardData.cardholdername,
                  }}
                  onSubmit={(values, action) => {
                    props.setCardData({
                      ...props.cardData,
                      cardNumber: values.cardNumber,
                      valid: values.valid,
                      cvv: values.cvv,
                      cardholdername: values.cardholdername,
                    });
                    props.handleCardData(values.cardNumber, values.valid, values.cvv, values.cardholdername);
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
                      <View style={{flexDirection:'row'}}>
                      <RNTextInput
                        textName={strings.cardNumberLabel}
                        editable={true}
                        placeholder="Card Number"
                        keyboardType="number-pad"
                        showLeftImage={true}
                        autoCapitalize="none"
                        value={values.cardNumber}
                        onChangeText={(text) => {
                          handleChange('cardNumber')(text);
                          // Implement your card recognition logic here
                          const recognizedCardType = recognizeCardType(text);
                          // Set the card image based on the recognized card type
                          switch (recognizedCardType) {
                            case 'VISA':
                              setCardImage(VISA_IMAGE);
                              break;
                            case 'MASTERCARD':
                              setCardImage(MASTERCARD_IMAGE);
                              break;
                              case 'AMEX':
                                setCardImage(AMEX_IMAGE);
                                break;
                              case 'DISCOVER':
                                setCardImage(DISCOVER_IMAGE);
                                break;
                            default:
                              setCardImage(null); // No image for unknown card type
                              break;
                          }
                        }}
                        onBlur={handleBlur('cardNumber')}
                        textInputContainer={{ color: colors.commonWhiteColor }}
                        error={String(errors.cardNumber || undefined)}
                        isError={touched.cardNumber && errors.cardNumber}
                      />
                      {cardImage && (
                        <View style={{position:'absolute',right:15,top:40}}> 
                      <Image source={cardImage} resizeMode={'contain'} style={{ width: 40, height: 40 }} />
                          </View>
                    )}
                      </View>

                      <View style={styles.pinCodeContainer}>
                        <View style={{ flex: 3 }}>
                          <RNTextInput
                            textName={strings.validLabel}
                            textInputContainer={{ color: colors.commonWhiteColor }}
                            editable={true}
                            placeholder="MM/YY"
                            keyboardType="number-pad"
                            autoCapitalize="none"
                            value={values.valid}
                            mainContainerInput={{ width: '95%' }}
                            // onChangeText={handleChange('valid')}
                            onChangeText={(text) => {
                              let textTemp = text;

                              // Allow only numbers, and limit the length to 4 characters (e.g., "MM/YY")
                              textTemp = textTemp.replace(/[^0-9]/g, '').slice(0, 4);
                            
                              // Automatically add a slash after the first two characters, but not if the next character is also a slash
                              if (textTemp.length >= 2 && textTemp[2] !== '/') {
                                textTemp = textTemp.slice(0, 2) + '/' + textTemp.slice(2);
                              }
                            
                              // Handle the case when the input is empty and remove any remaining slash
                              if (textTemp === '') {
                                textTemp = '';
                              }
                            
                              handleChange('valid')(textTemp);
                            }}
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
                            textInputContainer={{ color: colors.commonWhiteColor }}
                          />
                        </View>
                      </View>
                      <RNTextInput
                        textName={strings.cardHolderNumber}
                        editable={true}
                        placeholder="Card Holder Name"
                        showLeftImage={true}
                        autoCapitalize="none"
                        value={values.cardholdername}
                        onChangeText={handleChange('cardholdername')}
                        onBlur={handleBlur('cardholdername')}
                        textInputContainer={{ color: colors.commonWhiteColor }}
                        error={String(errors.cardholdername || undefined)}
                        isError={touched.cardholdername && errors.cardholdername}
                      />
                      <Button
                        buttonText={props?.params?.navType == "isEditCard" ? 'Update Card' :strings.addCardLabel}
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

export default AddCardScreenView;
