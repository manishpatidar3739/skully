import React, { useContext, useRef, useState } from "react";
import { FlatList, Image, TouchableOpacity, Text, View } from 'react-native';
import EditProfileView from "./components/editprofile";
import { useNavigation } from "@react-navigation/native";
import * as yup from 'yup';
import strings from "../../../components/locales";
import CountryCode from "../../../components/CountryCode";
import { Modalize } from "react-native-modalize";
import styles from "./components/styles";
import RNTextInput from "../../../components/Input/RNTextInput";
import { CLOSE_ICON, CROSS_MODAL_ICON, LINE_IMAGE, SEARCH_ICON, USER_ICON_TAB_BAR } from "../../../theme/constantImages";
import { verticalScale } from "../../../utils/scale";
import Modal from "react-native-modal";
import { colors } from "../../../theme/colors";
import Button from "../../../components/Button";
import { fonts } from "../../../theme/Fonts";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import { BASEURL } from "../../../services/config";
import AsyncStorage from "@react-native-async-storage/async-storage";
import moment from "moment";

const EditProfile = () => {
  const { userData, setUserData }: any = useContext(UserContext);
  const [loading, setLoading] = useState(false);
  const navigation: any = useNavigation();
  const [filterCountryData, setFilterCountryData] = useState<any>(CountryCode);
  const [countryCodeSearch, setCountryCodeSearch] = useState('');
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [selectedCountryCode, setSelectedCountryCode] = useState('+91');
  const [imagePickerData, setImagePickerData] = useState<any>();
  const [bannerPickerData, setBannerPickerData] = useState<any>();
  console.log("🚀 ~ file: index.tsx:37 ~ EditProfile ~ userData?.data?.data:", userData?.data?.data)

  const [userProfileData, setUserProfileData] = useState({
    email: userData?.data?.data?.attributes?.email,
    username: userData?.data?.data?.attributes?.username,
    name: userData?.data?.data?.attributes?.name,
    date: userData?.data?.data?.attributes?.birthday,
    mobileNumber: userData?.data?.data?.attributes?.phone_number,
    profile_picture: userData?.data?.data?.attributes?.profile_picture,
    banner_picture: userData?.data?.data?.attributes?.banner_picture,
  });
  const [imagePicker, setImagePicker] = useState('');
  const [bannerPicker, setBannerPicker] = useState('');
  const [bioData, setBioData] = useState(userData?.data?.data?.attributes?.bio);

  const editProfileSchema = yup.object().shape({
    email: yup
      .string()
      .matches(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter valid email')
      .required(strings.emailIsRequired),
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
    navigation.navigate("UpdatePassword");
  };
  
  function handleVerifyAccount() {
    navigation.navigate("VerifyAccount");
  };

  async function handleEditProfile(email: any, username: any, name: any, date: any, mobileNumber: any) {
    try {
      setLoading(true); 
      
      let formdata = new FormData();
      formdata.append("name", name)
      formdata.append("email", email)
      formdata.append("birthday", moment(date).format('DD/MM/YYYY'))
      formdata.append("username", username)
      formdata.append("isd", selectedCountryCode)
      formdata.append("bio", bioData ? bioData :'' )
      formdata.append("phone_number", mobileNumber)
      imagePickerData?.uri ? formdata.append('profile_picture',{ uri: imagePickerData?.uri, name: 'profile_image.jpg', type: imagePickerData?.type } ): null
      bannerPickerData?.uri ? formdata.append('banner_picture',{ uri: bannerPickerData?.uri, name: 'profile_image.jpg', type: bannerPickerData?.type } ): null
      const header = {
        "Content-Type": "multipart/form-data",
        'access-token': userData.headers['access-token'],
        'client': userData.headers.client,
        'uid': userData.headers.uid
      }
      try {
        const res = await apiCall('PUT', apiEndPoints.USER_SIGNUP, formdata, header);
        console.log("USER_SIGNUP~ handleEditProfile ~ res:", res.data.data)
        if (res.status == 200) {
          console.log("🚀 ~ file: index.tsx:106 ~ handleEditProfile ~ res:", res.data.data.attributes)

          await AsyncStorage.setItem('userData', JSON.stringify(res));
          await setUserData(res);
          showCustomAlertMessage('Success !!', 'Profile update successfully updated', 'success');
          navigation.navigate("Profile");
        }
        setLoading(false);
      } catch (error: any) {
        setLoading(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      setLoading(false);
      console.log("error:", error)
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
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
  function handleBioData(e: string) {
    setBioData(e);
  }

  return (
    <View style={{ flex: 1 }}>
      <EditProfileView
        setUserProfileData={setUserProfileData}
        userProfileData={userProfileData}
        editProfileSchema={editProfileSchema}
        setImagePicker={setImagePicker}
        imagePicker={imagePicker}
        handleUpdatePassword={handleUpdatePassword}
        handleVerifyAccount={handleVerifyAccount}
        handleEditProfile={handleEditProfile}
        loading={loading}
        handleCountryCode={onOpen}
        handleBioData={handleBioData}
        selectedCountryCode={selectedCountryCode}
        handleDeleteAccount={handleDeleteAccount}
        setImagePickerData={setImagePickerData}
        bioData={bioData}
        bannerPicker={bannerPicker}
        setBannerPickerData={setBannerPickerData}
        setBannerPicker={setBannerPicker}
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
              />
              <Button
                buttonText={strings.cancelLabel}
                style={{ backgroundColor: colors.commonWhiteColor, width: '70%' }}
                buttonType={'tertiary'}
                onPress={() => setDeleteConfirmationModal(false)}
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
