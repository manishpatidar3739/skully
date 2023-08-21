import React, { useRef, useState } from "react";
import { Alert, Dimensions, FlatList, Image, TouchableOpacity, Text, View } from 'react-native';
import EditProfileView from "./components/editprofile";
import { useNavigation } from "@react-navigation/native";
import * as yup from 'yup';
import strings from "../../../components/locales";
import CountryCode from "../../../components/CountryCode";
import { Modalize } from "react-native-modalize";
import styles from "./components/styles";
import RNTextInput from "../../../components/Input/RNTextInput";
import { CLOSE_ICON, CROSS_MODAL_ICON, LINE_IMAGE, SEARCH_ICON } from "../../../theme/constantImages";
import { verticalScale } from "../../../utils/scale";
import Modal from "react-native-modal";
import { DimensionsScale } from "../../../theme/Dimensions";
import { colors } from "../../../theme/colors";
import Button from "../../../components/Button";
import { fonts } from "../../../theme/Fonts";

const EditProfile = () => {
  const [imagePicker, setImagePicker] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigation: any = useNavigation();
  const [filterCountryData, setFilterCountryData] = useState<any>(CountryCode);
  const [countryCodeSearch, setCountryCodeSearch] = useState('');
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [selectedCountryCode, setSelectedCountryCode] = useState('+91');
  const [userData, setUserData] = useState({
    email: "",
    username: "",
    name: "",
    date: "",
    mobileNumber: "",
  });

  const editProfileSchema = yup.object().shape({
    email: yup
      .string()
      .matches(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter valid email')
      .required(strings.emailIsRequired),
    password: yup
      .string()
      .min(8, ({ min }) => `Password must be at least ${min} characters`)
      .required(strings.passwordIsRequired),
    confirmPassword: yup.string()
      .oneOf([yup.ref('password')], strings.passwordMatch)
      .required(strings.confirmNewPasswordRequired),
    username: yup.string()
      .matches(/^\S*$/, strings.noWhiteSpaceAllowed)
      .required(strings.usernameRequired),
    name: yup.string()
      .required(strings.firstNameRequired)
      .min(2, strings.firstNameLimit),
    date: yup.string()
      .required(strings.dobError),
    mobileNumber: yup.string()
      .required(strings.mobileNumberRequired)
      .matches(/^[0-9\b]+$/, strings.mobileNumberInvalid),
  });

  function handleUpdatePassword() {
    navigation.navigate("UpdatePassword")
  };
  function handleVerifyAccount() {
    navigation.navigate("VerifyAccount")
  };

  function handleEditProfile() {

  };

  const modalizeRef = useRef<Modalize>(null);

  const onOpen = () => {
    modalizeRef.current?.open();
  };

  function handleCountryCode(item: any) {
    setSelectedCountryCode(item.dial_code)
    setFilterCountryData(CountryCode);
    modalizeRef.current?.close();
  };

  function handleCountrySearching(params: any) {
    setCountryCodeSearch(params);
    const lowerCased = params.toLowerCase();
    let list = CountryCode.filter(data => data.name.toLowerCase().includes(lowerCased))
    setFilterCountryData(list.length > 0 ? list : CountryCode);
  };

  function handleDeleteAccount() {
    setDeleteConfirmationModal(true);
  }

  return (
    <View style={{ flex: 1 }}>
      <EditProfileView
        setUserData={setUserData}
        userData={userData}
        editProfileSchema={editProfileSchema}
        setImagePicker={setImagePicker}
        imagePicker={imagePicker}
        handleUpdatePassword={handleUpdatePassword}
        handleVerifyAccount={handleVerifyAccount}
        handleEditProfile={handleEditProfile}
        loading={loading}
        handleCountryCode={onOpen}
        selectedCountryCode={selectedCountryCode}
        handleDeleteAccount={handleDeleteAccount}
      />

      <Modal
        isVisible={deleteConfirmationModal}
        onBackdropPress={() => setDeleteConfirmationModal(false)}
      >
        <View style={styles.deletModalMainContainer}>
          <View style={styles.firstModalContainer}>
            <TouchableOpacity onPress={() => setDeleteConfirmationModal(false)}>
              <Image style={styles.crossImageStyle} source={CLOSE_ICON} />
            </TouchableOpacity>
          </View>
          <View style={styles.modalSecondContainer}>
            <Text style={styles.deleteConfirmationText}>{strings.deleteConfirmation}</Text>
            <View style={{ width: '100%', alignItems: 'center', marginVertical: verticalScale(20) }}>
              <Button
                buttonText={strings.yesDeleteAccountLabel}
                buttonType={'primary'}
                style={{ width: '70%' }}
                buttonLabelStyle={{ fontFamily: fonts.heavy }}
              />
              <Button
                buttonText={strings.cancelLabel}
                style={{ backgroundColor: colors.commonWhiteColor, width: '70%' }}
                buttonType={'tertiary'}
                onPress={() => setDeleteConfirmationModal(false)}
                buttonLabelStyle={{ fontFamily: fonts.heavy }}
              />
            </View>

          </View>
        </View>
      </Modal>

      {/* // country code picker */}
      <Modalize
        childrenStyle={styles.modalizeStyle}
        handleStyle={styles.modalMainStyle}
        overlayStyle={{ backgroundColor: 'rgba(0,0,0,0.9)' }}
        ref={modalizeRef}

        modalHeight={80}
        modalStyle={{ flex: 1 }}

        onClose={() => {
          setFilterCountryData(CountryCode);
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.searchMainContainer}>
            <View style={{ flex: 5.8 }}>
              <RNTextInput
                mainContainerInput={styles.mainInputContainer}
                editable={true}
                rightImage={CROSS_MODAL_ICON}
                placeholder="Search"
                keyboardType="default"
                handleRightImage={() => { setCountryCodeSearch(''), setFilterCountryData(CountryCode) }}
                showRightImage={countryCodeSearch.length > 0 ? true : false}
                onChangeText={(e) => handleCountrySearching(e)}
                value={countryCodeSearch}
                style={styles.searchInputContainer}
                notValidWithFormik={true}
                rightIconStyle={styles.rightIconStylesInput}
              />
            </View>
            <View style={styles.searchIconContainer}>
              <Image resizeMode="contain" source={SEARCH_ICON} style={styles.searchImageStyle} />
            </View>
          </View>
          <FlatList
            data={filterCountryData}
            contentContainerStyle={{ marginTop: verticalScale(20) }}
            renderItem={({ item }: any) => {
              return (
                <TouchableOpacity onPress={() => handleCountryCode(item)} style={styles.countryItemContainer}>
                  <Text style={styles.countryNameText}>{item?.name}</Text>
                  <Image style={styles.borderStyles} source={LINE_IMAGE} />
                </TouchableOpacity>
              )
            }}
          />
        </View>
      </Modalize>

    </View>
  );
};
export default EditProfile;
