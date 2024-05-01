import React, { useState } from "react";
import { Image, ListRenderItem, Text, TouchableOpacity, View, ScrollView, KeyboardAvoidingView, Keyboard, Platform, TextInput, GestureResponderEvent, FlatList, Alert } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON, CHAT_EDIT_ICON, EDIT_ICON, EDIT_ICON_PREVIEW, NO_IMAGE_SELECTED } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import Button from "../../../../components/Button";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import Dropdown from "../../../../components/dropdown";
import moment from 'moment';

interface CreateNewListingInterface {
  handleOtherFeild(e: string): void;
  selectedPlaceholder: any;
  setHatDetail(arg0: any): unknown;
  uploadImageList: any;
  handleSelectedImages: ListRenderItem<any> | null | undefined;
  colorsData: any;
  conditionData: any;
  otherOptionValue: any;
  sizeData: any;
  listingData: any;
  setListingData(arg0: any): unknown;
  handleCreateNewListing(titleName: any, productDescription: any, buyPrice: any, value: any): unknown;
  newListingSchema: any;
  handleUpload: any;
  styleData: any;
  isLoadingPublish: any;
  isLoading: any;
  quantity: any;
  brand: any;
  hatDetail: any;
  params: any;
  handleOpenEditorGrid: any;
}

const CreateNewListing = (props: CreateNewListingInterface) => {
  //@ts-ignore
  const sortedList: any = props.uploadImageList.slice().sort((a: any, b: any) => new Date(b.date) - new Date(a.date));

  const compareDates = (obj1: any, obj2: any) => {
    const moment1 = moment(obj1.date, 'HH:mm:ss.SSS');
    const moment2 = moment(obj2.date, 'HH:mm:ss.SSS');

    if (moment1.isAfter(moment2)) {
      return -1;
    } else if (moment1.isBefore(moment2)) {
      return 1;
    } else {
      return 0;
    }
  };
  const sortedTimeArray = sortedList.sort((a: any, b: any) => compareDates(b, a));

  const [showImageRequiredError, setShowImageRequiredError] = useState(false);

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
              HeaderText={props?.params?.navType == "UpdateList" ? strings.editListingLabel : strings.newlistingLabel}
              leftImg={BACK_ICON}
              isGoBack={true}
            />
          </View>

          <View style={styles.secondContainer}>
            <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
              <View style={styles.secondContainer} onStartShouldSetResponder={() => true}>
                <View style={styles.mainFormikContainer}>
                  <Formik
                    enableReinitialize
                    initialValues={{
                      titleName: props.listingData.titleName,
                      productDescription: props.listingData.productDescription,
                      buyPrice: props.listingData.buyPrice,
                      // shippingPrice: props.listingData.shippingPrice,
                      value: '',
                    }}
                    onSubmit={(values, action) => {
                      if (props.uploadImageList.length > 0) {
                        const stringBuyNowValue = values.buyPrice; // Replace this with your string value
                        // 1. Parse the string into a floating-point number
                        const floatBuyNowValue = parseFloat(stringBuyNowValue);
                        // 2. Round the number to two decimal places
                        const roundedBuyNowValue = floatBuyNowValue.toFixed(2);

                        // const stringshippingPriceValue = values.shippingPrice; // Replace this with your string value
                        // // 1. Parse the string into a floating-point number
                        // const floatShippingValue = parseFloat(stringshippingPriceValue);
                        // // 2. Round the number to two decimal places
                        // const roundedShippingValue = floatShippingValue.toFixed(2);
                        props.setListingData({
                          ...props.listingData,
                          titleName: values.titleName,
                          productDescription: values.productDescription,
                          buyPrice: roundedBuyNowValue,
                          // shippingPrice: roundedShippingValue,
                        });
                        props.handleCreateNewListing(values.titleName, values.productDescription, roundedBuyNowValue, values.value);
                      } else {
                        setShowImageRequiredError(true)
                      }
                    }}
                    validationSchema={props.newListingSchema}
                  >
                    {({
                      handleChange,
                      handleBlur,
                      handleSubmit,
                      values,
                      errors,
                      touched,
                      setFieldValue,
                      setFieldError,
                    }) => (
                      <>
                        {props.uploadImageList.length > 0 ?
                          (
                            <View style={[styles.imageUploadView, { paddingHorizontal: verticalScale(20), paddingRight: 0, paddingTop: verticalScale(10) }]}>

                             {sortedTimeArray?.length > 1 && <View style={{ width: '100%', alignItems: 'center', flexDirection: 'row', justifyContent: 'flex-end', paddingBottom: verticalScale(20) }}>
                                <TouchableOpacity onPress={props.handleOpenEditorGrid} style={{flexDirection:'row'}}>
                                  <Text style={{ fontSize: verticalScale(15), fontFamily: fonts.heavy,color:colors.blackCommonColor }}>{strings.editLabel} </Text>
                                  <Image style={{ width: verticalScale(20), height: verticalScale(20) }} source={EDIT_ICON_PREVIEW} />
                                </TouchableOpacity>
                              </View>}

                              <FlatList
                                data={sortedTimeArray}
                                horizontal={true}
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={(_item, index) => `_key${index.toString()}`}
                                contentContainerStyle={styles.flatListContentStyle}
                                renderItem={props.handleSelectedImages}
                              />
                            </View>
                          )
                          :
                          (
                            <View style={styles.imageUploadView}>
                              <View style={styles.uploadSquareContainer}>
                                <Image resizeMode="contain" style={styles.imageUploadStyle} source={NO_IMAGE_SELECTED} />
                                <Text style={styles.imageUploadDescripton}>Hint: Please upload your image in 1:1 format</Text>
                              </View>
                            </View>
                          )
                        }
                        {props?.uploadImageList?.length > 0 ? null : <Button
                          buttonType={'secondary'}
                          buttonText={strings.uploadLabel}
                          onPress={props.handleUpload}
                          style={styles.uploadStyle}
                        />}
                        {showImageRequiredError &&
                          <Text style={[styles.error, { textAlign: 'center' }]}>{'Photo required'}</Text>
                        }

                        <RNTextInput
                          textName={strings.titleLabel}
                          editable={true}
                          placeholder="Add title of your listing"
                          keyboardType="default"
                          showLeftImage={true}
                          autoCapitalize="none"
                          value={values.titleName}
                          notValidWithFormik={true}
                          onChangeText={handleChange('titleName')}
                          onBlur={handleBlur('titleName')}
                          error={String(errors.titleName || undefined)}
                          isError={touched.titleName && errors.titleName}
                          textStylelabel={{ color: colors.commonGreyColor }}
                          textInputContainer={{ color: colors.blackCommonColor }}
                        />
                        <RNTextInput
                          textName={strings.productDescription}
                          editable={true}
                          textInputContainer={{
                            color: colors.blackCommonColor,
                            height: verticalScale(85),
                            paddingTop: verticalScale(15),
                            paddingBottom: verticalScale(15),
                            paddingRight: verticalScale(20),
                            textAlignVertical: 'top'
                          }}
                          placeholder="Provide a brief hat description"
                          keyboardType="default"
                          showLeftImage={false}
                          autoCapitalize="none"
                          notValidWithFormik={true}
                          multiline={true}
                          value={values.productDescription}
                          onChangeText={handleChange('productDescription')}
                          textStylelabel={{ color: colors.commonGreyColor }}
                        />

                        <View style={styles.mobileMainContainer}>
                          <Text style={styles.mobileNumberlabel}>{strings.buyNowPriceLabel}</Text>
                          <View style={[styles.mainMobileContain, { borderColor: colors.darkGreyColor }]}>
                            <View style={styles.mobileCodeView}>
                              <Text style={styles.countryCodeText}>{'$'}</Text>
                            </View>
                            <View style={[styles.mobileContainLineView, { backgroundColor: colors.darkGreyColor }]} />
                            <View style={styles.textInputMobileView}>
                              <TextInput
                                editable={true}
                                placeholder="00.00"
                                autoCapitalize="none"
                                keyboardType="decimal-pad"
                                value={values.buyPrice}
                                onChangeText={handleChange('buyPrice')}
                                onBlur={handleBlur('buyPrice')}
                                style={styles.mobileNumberTextInput}
                                placeholderTextColor={colors.darkGreyColor}
                                selectionColor={colors.darkGreyColor}
                              />
                            </View>
                          </View>
                          {errors.buyPrice &&
                            <Text style={styles.error}>{String(errors.buyPrice || undefined)}</Text>
                          }
                        </View>
                        {/* <View style={styles.mobileMainContainer}>
                          <Text style={styles.mobileNumberlabel}>{strings.buyNowPriceLabel}</Text>
                          <View style={[styles.mainMobileContain, { borderColor: colors.darkGreyColor }]}>
                            <View style={styles.mobileCodeView}>
                              <Text style={styles.countryCodeText}>{'$'}</Text>
                            </View>
                            <View style={[styles.mobileContainLineView, { backgroundColor: colors.darkGreyColor }]} />
                            <View style={styles.textInputMobileView}>
                              <TextInput
                                editable={true}
                                placeholder="00:00"
                                autoCapitalize="none"
                                keyboardType="decimal-pad"
                                value={values.shippingPrice}
                                onChangeText={handleChange('shippingPrice')}
                                onBlur={handleBlur('shippingPrice')}
                                style={styles.mobileNumberTextInput}
                                placeholderTextColor={colors.darkGreyColor}
                                selectionColor={colors.darkGreyColor}
                              />
                            </View>
                          </View>
                          {errors.shippingPrice &&
                            <Text style={styles.error}>{String(errors.shippingPrice || undefined)}</Text>
                          }
                        </View> */}
                        <View style={styles.boxContainer}>
                          <View style={{ flex: 3 }}>
                            <Dropdown
                              dropDownMainStyle={styles.dropdownContainer}
                              dropDownLabelText={'Size'}
                              placeholder={props?.selectedPlaceholder?.size}
                              renderSelectedItem={(value: any) => {
                                props.setHatDetail({
                                  ...props.hatDetail,
                                  hat_size_id: value?.value,
                                })
                              }}
                              labelField={"name"}
                              isDropDownText={false}
                              data_list={props.sizeData}
                              isMultiple={false}
                            />
                          </View>
                          <View style={{ flex: 3 }}>
                            <Dropdown
                              dropDownMainStyle={styles.dropdownContainer}
                              dropDownLabelText={'Color'}
                              placeholder={props?.selectedPlaceholder?.color}
                              renderSelectedItem={(value: any) => {
                                props.setHatDetail({
                                  ...props.hatDetail,
                                  hat_color_id: value?.value,
                                })
                              }}
                              labelField={"name"}
                              isDropDownText={false}
                              data_list={props.colorsData}
                              isMultiple={false}
                            />
                          </View>
                        </View>
                        <View style={styles.boxContainer}>
                          <View style={{ flex: 3 }}>
                            <Dropdown
                              dropDownMainStyle={styles.dropdownContainer}
                              dropDownLabelText={'Style'}
                              placeholder={props?.selectedPlaceholder?.style}
                              renderSelectedItem={(value: any) => {
                                props.setHatDetail({
                                  ...props.hatDetail,
                                  hat_type_id: value?.value,
                                })
                              }}
                              labelField={"name"}
                              isDropDownText={false}
                              data_list={props.styleData}
                              isMultiple={false}
                            />
                          </View>
                          <View style={{ flex: 3 }}>
                            <Dropdown
                              dropDownMainStyle={styles.dropdownContainer}
                              dropDownLabelText={'Condition'}
                              placeholder={props?.selectedPlaceholder?.condition}
                              renderSelectedItem={(value: any) => {
                                props.setHatDetail({
                                  ...props.hatDetail,
                                  hat_condition_id: value?.value,
                                })
                              }}
                              labelField={"name"}
                              isDropDownText={false}
                              data_list={props.conditionData}
                              isMultiple={false}
                            />
                          </View>
                        </View>
                        <View style={styles.boxContainer}>
                          <View style={{ flex: 3 }}>
                            <Dropdown
                              dropDownMainStyle={styles.dropdownContainer}
                              dropDownLabelText={'Brand'}
                              placeholder={props?.selectedPlaceholder?.brand}
                              renderSelectedItem={(value: any) => {
                                props.setHatDetail({
                                  ...props.hatDetail,
                                  hat_brand_id: value?.value,
                                })
                              }}
                              labelField={"name"}
                              isDropDownText={false}
                              data_list={props.brand}
                              isMultiple={false}
                            />
                          </View>
                          <View style={{ flex: 3 }}>
                            <Dropdown
                              dropDownMainStyle={styles.dropdownContainer}
                              dropDownLabelText={'Quantity'}
                              placeholder={props?.selectedPlaceholder?.quantity}
                              renderSelectedItem={(value: any) => {
                                props.setHatDetail({
                                  ...props.hatDetail,
                                  quantity: value?.value,
                                })
                              }}
                              labelField={"name"}
                              isDropDownText={false}
                              data_list={props.quantity}
                              isMultiple={false}
                            />
                          </View>
                        </View>
                        <RNTextInput
                          textName={'Other'}
                          editable={true}
                          placeholder="Other"
                          keyboardType="default"
                          showLeftImage={true}
                          autoCapitalize="none"
                          value={props.otherOptionValue}
                          notValidWithFormik={true}
                          onChangeText={props.handleOtherFeild}
                          textStylelabel={{ color: colors.commonGreyColor }}
                          textInputContainer={{ color: colors.blackCommonColor }}
                        />

                        <View style={styles.boxContainer}>
                          {props?.params?.navType == "UpdateList" ?
                            <>
                              <View style={styles.buttonContainer}>
                                <Button
                                  buttonText={'Update'}
                                  onPress={() => { handleSubmit(), setFieldValue('value', 'update') }}
                                  style={styles.buttonStyle}
                                />
                              </View>
                              <View style={styles.buttonContainer}>
                                <Button
                                  buttonText={strings.publishLabel}
                                  onPress={() => { handleSubmit(), setFieldValue('value', 'publish') }}
                                  style={styles.buttonStyle}
                                  buttonType={'tertiary'}
                                />
                              </View>
                            </>
                            :
                            <>
                              <View style={styles.buttonContainer}>
                                <Button
                                  buttonText={strings.saveLabel}
                                  onPress={() => { handleSubmit(), setFieldValue('value', 'save') }}
                                  style={styles.buttonStyle}
                                />
                              </View>
                              <View style={styles.buttonContainer}>
                                <Button
                                  buttonText={strings.publishLabel}
                                  buttonType={'tertiary'}
                                  style={styles.buttonStyle}
                                  onPress={() => { handleSubmit(), setFieldValue('value', 'publish') }}
                                />
                              </View>
                            </>
                          }
                        </View>
                      </>
                    )}
                  </Formik>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableOpacity>
  );
};
export default CreateNewListing;
