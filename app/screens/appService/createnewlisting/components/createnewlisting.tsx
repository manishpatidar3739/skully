import React from "react";
import { Image, ListRenderItem, Text, TouchableOpacity, View, ScrollView, KeyboardAvoidingView, Keyboard, Platform, TextInput, GestureResponderEvent, FlatList } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON, NO_IMAGE_SELECTED } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import Button from "../../../../components/Button";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { Formik } from "formik";
import Dropdown from "../../../../components/dropdown";

interface CreateNewListingInterface {
  isSelectedImages: any;
  handleSelectedImages: ListRenderItem<any> | null | undefined;
  handlePublish: ((event: GestureResponderEvent) => void) | undefined;
  colorsData: any;
  conditionData: any;
  sizeData: any;
  listingData: any;
  setListingData(arg0: any): unknown;
  handleCreateNewListing(titleName: any, productDescription: any, buyPrice: any): unknown;
  newListingSchema: any;
  handleUpload: any;
}

const CreateNewListing = (props: CreateNewListingInterface) => {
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
              HeaderText={strings.newlistingLabel}
              leftImg={BACK_ICON}
              isGoBack={true}
            />
          </View>

          <View style={styles.secondContainer}>
            <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
              <View style={styles.secondContainer} onStartShouldSetResponder={() => true}>

                {props.isSelectedImages.length > 0 ?
                  (
                    <View style={[styles.imageUploadView, { paddingHorizontal: verticalScale(20),paddingRight:0 }]}>
                      <FlatList
                        data={props.isSelectedImages}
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
                        <Text style={styles.imageUploadDescripton}>Hint: Please upload your Image in size 360x240</Text>
                      </View>
                    </View>
                  )
                }
                <Button
                  buttonType={'secondary'}
                  buttonText={strings.uploadLabel}
                  onPress={props.handleUpload}
                  style={styles.uploadStyle}
                />
                <View style={styles.mainFormikContainer}>
                  <Formik
                    enableReinitialize
                    initialValues={{
                      titleName: props.listingData.titleName,
                      productDescription: props.listingData.productDescription,
                      buyPrice: props.listingData.buyPrice,
                    }}
                    onSubmit={(values, action) => {
                      props.setListingData({
                        ...props.listingData,
                        titleName: values.titleName,
                        productDescription: values.productDescription,
                        buyPrice: values.buyPrice,
                      });
                      props.handleCreateNewListing(values.titleName, values.productDescription, values.buyPrice);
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
                    }) => (
                      <>
                        <RNTextInput
                          textName={strings.nameLabel}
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
                          placeholder="Provide a brief product description"
                          keyboardType="default"
                          showLeftImage={false}
                          autoCapitalize="none"
                          notValidWithFormik={true}
                          multiline={true}
                          value={values.productDescription}
                          onChangeText={handleChange('productDescription')}
                          textStylelabel={{ color: colors.commonGreyColor }}
                          error={String(errors.productDescription || undefined)}
                          isError={touched.productDescription && errors.productDescription}
                        />

                        <View style={styles.mobileMainContainer}>
                          <Text style={styles.mobileNumberlabel}>{strings.buyNowPriceLabel}</Text>
                          <View style={[styles.mainMobileContain, { borderColor: touched.buyPrice && errors.buyPrice ? colors.commonRedColor : colors.darkGreyColor }]}>
                            <View style={styles.mobileCodeView}>
                              <Text style={styles.countryCodeText}>{'$'}</Text>
                            </View>
                            <View style={[styles.mobileContainLineView, { backgroundColor: touched.buyPrice && errors.buyPrice ? colors.commonRedColor : colors.darkGreyColor }]} />
                            <View style={styles.textInputMobileView}>
                              <TextInput
                                editable={true}
                                placeholder="00:00"
                                keyboardType="number-pad"
                                autoCapitalize="none"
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

                        <RNTextInput
                          textName={strings.nameLabel}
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

                        <View style={styles.boxContainer}>
                          <View style={{ flex: 3 }}>
                            <Dropdown
                              dropDownMainStyle={styles.dropdownContainer}
                              dropDownLabelText={'Color'}
                              placeholder={'Color'}
                              renderSelectedItem={(value: any) => console.log("value", value)}
                              labelField={"name"}
                              isDropDownText={false}
                              data_list={props.colorsData}
                              isMultiple={true}
                            />
                          </View>
                          <View style={{ flex: 3 }}>
                            <Dropdown
                              dropDownMainStyle={styles.dropdownContainer}
                              dropDownLabelText={'Name'}
                              placeholder={'Size'}
                              renderSelectedItem={(value: any) => console.log("value", value)}
                              labelField={"name"}
                              isDropDownText={false}
                              data_list={props.sizeData}
                              isMultiple={true}
                            />
                          </View>
                        </View>
                        <View style={styles.boxContainer}>
                          <View style={{ flex: 3 }}>
                            <Dropdown
                              dropDownMainStyle={styles.dropdownContainer}
                              dropDownLabelText={'Condition'}
                              placeholder={'Condition'}
                              renderSelectedItem={(value: any) => console.log("value", value)}
                              labelField={"name"}
                              isDropDownText={false}
                              data_list={props.conditionData}
                              isMultiple={true}
                            />
                          </View>
                          <View style={{ flex: 3 }}>
                            <Dropdown
                              dropDownMainStyle={styles.dropdownContainer}
                              dropDownLabelText={'Size'}
                              placeholder={'Size'}
                              renderSelectedItem={(value: any) => console.log("value", value)}
                              labelField={"name"}
                              isDropDownText={false}
                              data_list={props.sizeData}
                              isMultiple={true}
                            />
                          </View>
                        </View>
                        <View style={styles.boxContainer}>
                          <View style={styles.buttonContainer}>
                            <Button
                              buttonText={strings.saveLabel}
                              onPress={handleSubmit}
                              style={styles.buttonStyle}
                            />
                          </View>
                          <View style={styles.buttonContainer}>
                            <Button
                              buttonText={strings.publishLabel}
                              buttonType={'tertiary'}
                              style={styles.buttonStyle}
                              onPress={props.handlePublish}
                            />
                          </View>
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
