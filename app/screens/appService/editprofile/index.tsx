import React, { useContext, useEffect, useState } from "react";
import { FlatList, Image, TouchableOpacity, Text, View, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native';
import EditProfileView from "./components/editprofile";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import * as yup from 'yup';
import strings from "../../../components/locales";
import CountryCode from "../../../components/CountryCode";
import { Modalize } from "react-native-modalize";
import styles from "./components/styles";
import RNTextInput from "../../../components/Input/RNTextInput";
import { CHECKED_TERMS_ICON, CLOSE_ICON, CROSS_MODAL_ICON, LINE_IMAGE, SEARCH_ICON, UN_CHECKED_TERMS_ICON, USER_ICON_TAB_BAR } from "../../../theme/constantImages";
import { verticalScale } from "../../../utils/scale";
import Modal from "react-native-modal";
import { colors } from "../../../theme/colors";
import Button from "../../../components/Button";
import { fonts } from "../../../theme/Fonts";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import moment from "moment";
import OtpComponent from "../../../components/OtpVerification";
import OTPInputView from "@twotalltotems/react-native-otp-input";
import { Alert } from "react-native";
import FlashMessage from 'react-native-flash-message';
import { useAuth } from "../../../contexts/Auth";

const EditProfile = () => {
  const { userData, setUserData, setProductData }: any = useContext(UserContext);
  const [loading, setLoading] = useState(false);
  const navigation: any = useNavigation();
  const [filterCountryData, setFilterCountryData] = useState<any>(CountryCode);
  const [countryCodeSearch, setCountryCodeSearch] = useState('');
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [firstPolicyChecked, setIsFirstPolicyChecked] = useState(false);
  const [secondPolicyChecked, setIsSecondPolicyChecked] = useState(false);
  const [selectedCountryCode, setSelectedCountryCode] = useState(userData?.data?.data?.attributes?.isd);
  const [imagePickerData, setImagePickerData] = useState<any>();
  const [bannerPickerData, setBannerPickerData] = useState<any>();
  const [countryModal, setCountryModal] = useState(false);
  const [visibleOTPModal, setVisibleOTPModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [userProfileData, setUserProfileData] = useState({
    email: userData?.data?.data?.attributes?.email,
    username: userData?.data?.data?.attributes?.username,
    name: userData?.data?.data?.attributes?.name,
    // date: userData?.data?.data?.attributes?.birthday,
    mobileNumber: userData?.data?.data?.attributes?.phone_number,
    profile_picture_url: userData?.data?.data?.attributes?.profile_picture_url,
    banner_picture_url: userData?.data?.data?.attributes?.banner_picture_url,
    has_phone_verified: userData?.data?.data?.attributes?.has_phone_verified,
  });
  const [imagePicker, setImagePicker] = useState('');
  const [bannerPicker, setBannerPicker] = useState('');
  const [bioData, setBioData] = useState(userData?.data?.data?.attributes?.bio);
  const isFocused = useIsFocused();

  useEffect(() => {
    handleList()
  }, [isFocused]);

  async function handleList() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers.client,
        'uid': userData?.headers.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.PROFILE_DATA, null, header);
        if (res.status == 200) {
          await AsyncStorage.setItem('userData', JSON.stringify(res));
          await setUserData(res);
          await setUserProfileData({
            email: res?.data?.data?.attributes?.email,
            username: res?.data?.data?.attributes?.username,
            name: res?.data?.data?.attributes?.name,
            // date: res?.data?.data?.attributes?.birthday,
            mobileNumber: res?.data?.data?.attributes?.phone_number,
            profile_picture_url: res?.data?.data?.attributes?.profile_picture_url,
            banner_picture_url: res?.data?.data?.attributes?.banner_picture_url,
            has_phone_verified: res?.data?.data?.attributes?.has_phone_verified,
          });
          setBioData(res?.data?.data?.attributes?.bio)
          setSelectedCountryCode(res?.data?.data?.attributes?.isd)
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  const editProfileSchema = yup.object().shape({
    email: yup
      .string()
      .matches(/^\s*\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+\s*$/, 'Please enter valid email')
      .required(strings.emailIsRequired),
    username: yup.string()
      .matches(/^\S*$/, strings.noWhiteSpaceAllowed)
      .required(strings.usernameRequired),
    name: yup.string()
      .required(strings.nameRequired)
      .min(2, strings.firstNameLimit),
    // date: yup.string()
    //   .required(strings.dobError),
    mobileNumber: yup.string()
      // .required(strings.mobileNumberRequired)
      .matches(/^[0-9]{10}$/, strings.mobileNumberInvalid),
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
      // formdata.append("birthday", moment(date).format('DD/MM/YYYY'))
      formdata.append("username", username)
      formdata.append("isd", selectedCountryCode)
      formdata.append("bio", bioData ? bioData : '')
      formdata.append("phone_number", mobileNumber)
      imagePickerData?.uri ? formdata.append('profile_picture', { uri: imagePickerData?.uri, name: 'profile_image.jpg', type: imagePickerData?.type }) : null
      bannerPickerData?.uri ? formdata.append('banner_picture', { uri: bannerPickerData?.uri, name: 'profile_image.jpg', type: bannerPickerData?.type }) : null
      const header = {
        "Content-Type": "multipart/form-data",
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('PUT', apiEndPoints.USER_SIGNUP, formdata, header);
        if (res.status == 200) {
          await AsyncStorage.setItem('userData', JSON.stringify(res));
          await setUserData(res);
          await setUserProfileData({
            email: res?.data?.data?.attributes?.email,
            username: res?.data?.data?.attributes?.username,
            name: res?.data?.data?.attributes?.name,
            // date: res?.data?.data?.attributes?.birthday,
            mobileNumber: res?.data?.data?.attributes?.phone_number,
            profile_picture_url: res?.data?.data?.attributes?.profile_picture_url,
            banner_picture_url: res?.data?.data?.attributes?.banner_picture_url,
            has_phone_verified: res?.data?.data?.attributes?.has_phone_verified,
          });
          setSelectedCountryCode(res?.data?.data?.attributes?.isd)
          showCustomAlertMessage('Success', 'Profile update successfully updated', 'success');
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

  // const modalizeRef = useRef<Modalize>(null);

  const onOpen = () => {
    // modalizeRef.current?.open();
    setCountryModal(true)
  };

  function handleCountryCode(item: any) {
    setCountryCodeSearch("")
    setSelectedCountryCode(item.dial_code)
    setFilterCountryData(CountryCode);
    // modalizeRef.current?.close();
    setCountryModal(false)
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

  async function handleVerifyOtp(value: any) {
    Alert.alert(
      '',
      'Are you sure you want to verify mobile number?',
      [
        { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
        { text: 'Yes', onPress: () => handleVerifingMobileNumber() },
      ],
      { cancelable: false }
    )
  }

  async function handleVerifingMobileNumber() {
    setVisibleOTPModal(true)
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.SEND_PHONE_OTP, null, header);
        if (res.status == 200) {
          showCustomAlertMessage('Success', 'OTP Successfully Sent', 'success', '', 'top', '', 2500, { height: 110 })
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger', '', 'top', '', 2500, { height: 110 });
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger', '', 'top', '', 2500, { height: 110 });
    }
  };

  async function handleVerifyConfirmation() {
    setIsLoading(true)
    if (otp.length == 4) {
      try {
        const header = {
          'Content-Type': 'application/json',
          'access-token': userData?.headers['access-token'],
          'client': userData?.headers?.client,
          'uid': userData?.headers?.uid
        }
        try {
          const res = await apiCall('GET', apiEndPoints.PHONE_OTP_VERIFICATION + "?otp=" + otp, null, header);
          if (res.data.success === true) {
            setIsLoading(false)
            await AsyncStorage.setItem('userData', JSON.stringify(res));
            await setUserData(res);
            setSelectedCountryCode(res?.data?.data?.attributes?.isd)
            await setUserProfileData({
              email: res?.data?.data?.attributes?.email,
              username: res?.data?.data?.attributes?.username,
              name: res?.data?.data?.attributes?.name,
              // date: res?.data?.data?.attributes?.birthday,
              mobileNumber: res?.data?.data?.attributes?.phone_number,
              profile_picture_url: res?.data?.data?.attributes?.profile_picture_url,
              banner_picture_url: res?.data?.data?.attributes?.banner_picture_url,
              has_phone_verified: res?.data?.data?.attributes?.has_phone_verified,
            });
            setOtp("")
            setVisibleOTPModal(false)
            showCustomAlertMessage('Success', 'Mobile Number Successfully Verified', 'success', '', 'top', '', 2500, { height: 110 })
          } else {
            showCustomAlertMessage('Error', res?.data.errors[0], 'danger', '', 'top', '', 2500, { height: 110 });
            setIsLoading(false)
          }
        } catch (error: any) {
          setIsLoading(false)
          showCustomAlertMessage('Error', error.errors[0], 'danger', '', 'top', '', 2500, { height: 110 });
        }
      } catch (error: any) {
        // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    } else {
      setIsLoading(false)
      showCustomAlertMessage('Error', 'Ensure a 4-digit OTP', 'danger', '', 'top', '', 2500, { height: 110 });
    }
  };

  function formatPhoneNumber(phoneNumber: any) {
    // Check if the input is a valid 10-digit number
    if (/^\d{10}$/.test(phoneNumber)) {
      // Extract the first two digits as the country code
      const countryCode = selectedCountryCode !== "null" && selectedCountryCode ? selectedCountryCode : '+1';
      // Extract the last two digits
      const lastDigits = phoneNumber.substring(5, 10);
      // Combine all parts to create the formatted number
      const formattedNumber = `${countryCode}-${'X'.repeat(5)}${lastDigits}`;
      return formattedNumber;
    } else {
      // Handle invalid input (not a 10-digit number)
      return null;
    }
  };
  const auth = useAuth();

  async function handleDeleteConfirmAccount() {
    setIsLoading(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('DELETE', apiEndPoints.DELETE_ACCOUNT, null, header);
        if (res.status == 200) {
          setIsLoading(false);
          auth.signOut()
          await setUserData(null);
          await setProductData([]);
          setDeleteConfirmationModal(false);
          await AsyncStorage.removeItem('userData');
          await AsyncStorage.removeItem('userToken');
          navigation.push("HomeTab")
          showCustomAlertMessage('Success', 'Account Deleted successfully', 'success')
        }
      } catch (error: any) {
        setIsLoading(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger', '', 'top', '', 2500, { height: 110 });
      }
    } catch (error: any) {
      setIsLoading(false);
      showCustomAlertMessage('Error', 'Something went wrong', 'danger', '', 'top', '', 2500, { height: 110 });
    }
  }

  // Example usage:
  const formattedNumber = formatPhoneNumber(userData?.data?.data?.attributes?.phone_number);


  function handlePolicyChecked(params: any) {
    if (params == 1) {
      setIsFirstPolicyChecked(!firstPolicyChecked)
    } else {
      setIsSecondPolicyChecked(!secondPolicyChecked)
    }
  };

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
        handleVerifyOtp={handleVerifyOtp}
        formattedNumber={formattedNumber}
      />


      {/* // Modal for Delete account */}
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

            <View style={{ flexDirection: 'row', paddingTop: verticalScale(10) }}>
              <TouchableOpacity onPress={() => handlePolicyChecked(1)}>
                <Image style={{ width: verticalScale(15), height: verticalScale(15), top: 2 }} source={firstPolicyChecked ? CHECKED_TERMS_ICON : UN_CHECKED_TERMS_ICON} />
              </TouchableOpacity>
              <Text style={[styles.deleteConfirmationText, { fontSize: verticalScale(12), color: colors.darkGreyColor, textAlign: 'auto', width: '80%', paddingLeft: verticalScale(5) }]}>{'Data to be kept (All NOT-personal data): Listings & associated data, Username, Shipping price, Liked Hats, App Commission, etc.'}</Text>
            </View>

            <View style={{ flexDirection: 'row',paddingTop:verticalScale(10) }}>
              <TouchableOpacity onPress={() => handlePolicyChecked(2)} >
                <Image style={{ width: verticalScale(15), height: verticalScale(15), top: 2 }} source={secondPolicyChecked ? CHECKED_TERMS_ICON : UN_CHECKED_TERMS_ICON} />
              </TouchableOpacity>
              <Text style={[styles.deleteConfirmationText, { fontSize: verticalScale(12), color: colors.darkGreyColor, textAlign: 'auto', width: '80%', paddingLeft: verticalScale(5) }]}>{'If an account is deleted before withdrawing funds, the funds will be lost. Data to be deleted (All personally identifiable data): Email, Name, Phone Number, DOB, Bio, etc.'}</Text>
            </View>


            <View style={{ width: '100%', alignItems: 'center', marginVertical: verticalScale(20) }}>
              <Button
                buttonText={strings.yesDeleteAccountLabel}
                buttonType={'primary'}
                style={{ width: '70%' }}
                onPress={() => handleDeleteConfirmAccount()}
                // loading={isLoading}
                isButtonDisabled={firstPolicyChecked && secondPolicyChecked ? false : true}
                loading={firstPolicyChecked && secondPolicyChecked ? false : true}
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


      {/* // Modal for country code */}
      <Modal
        isVisible={countryModal}
        animationInTiming={500}
        animationOutTiming={1000}
        backdropTransitionInTiming={500}
        backdropTransitionOutTiming={1000}
        onBackdropPress={() => setCountryModal(!countryModal)}
        onBackButtonPress={() => setCountryModal(!countryModal)}
        style={{
          justifyContent: 'flex-end',
          margin: 0,
          position: 'absolute',
        }}
        avoidKeyboard={false}
      >
        <View style={[styles.modalContainer, { paddingTop: Platform.OS == 'ios' ? verticalScale(20) : 0 }]}>
          <TouchableOpacity onPress={() => setCountryModal(false)} style={{ width: verticalScale(30), height: verticalScale(30), alignItems: 'center', justifyContent: 'center', position: 'absolute', right: verticalScale(20), top: Platform.OS == 'ios' ? verticalScale(40) : verticalScale(20), zIndex: 99999 }}>
            <Image style={{ width: verticalScale(20), height: verticalScale(20) }} source={CROSS_MODAL_ICON} />
          </TouchableOpacity>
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
          <View onStartShouldSetResponder={() => true}>
            <FlatList
              data={filterCountryData}
              showsVerticalScrollIndicator={false}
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
        </View>
      </Modal>


      {/* // Modal for verification code */}

      {visibleOTPModal &&
        <View style={[styles.modalContainer]}>
          <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()} style={styles.OtpMainContainer}>
            <View style={styles.OtpMainContainer}>
              <View style={{ flex: 0.5, justifyContent: 'center', alignItems: 'flex-end', width: '100%' }}>
                <TouchableOpacity onPress={() => { setVisibleOTPModal(false), setOtp("") }} style={{ width: verticalScale(30), height: verticalScale(30), alignItems: 'center', justifyContent: 'center' }}>
                  <Image style={{ width: verticalScale(20), height: verticalScale(20) }} source={CROSS_MODAL_ICON} />
                </TouchableOpacity>
              </View>
              <View style={{ flex: 1.5 }}>
                <Text style={{ fontFamily: fonts.light, textAlign: 'center' }}>Enter OTP Code sent to {formattedNumber}</Text>
                <OTPInputView
                  style={{
                    width: '80%',
                    alignSelf: 'center'
                  }}
                  selectionColor={colors.blackCommonColor}
                  keyboardType={"number-pad"}
                  onCodeChanged={(code: string) => {
                    setOtp(code)
                  }}
                  code={otp}
                  pinCount={4}
                  autoFocusOnLoad={true}
                  codeInputFieldStyle={{
                    height: verticalScale(48),
                    width: verticalScale(35),
                    borderColor: colors.blackCommonColor,
                    borderRadius: 6,
                    textAlign: "center",
                    borderWidth: 1,
                    fontSize: verticalScale(14),
                    fontWeight: "500",
                    color: colors.blackCommonColor,
                    backgroundColor: colors.primaryThemeGradient,
                    shadowColor: "#000000",
                    shadowOffset: {
                      width: 0,
                      height: 3,
                    },
                    shadowRadius: 2,
                    shadowOpacity: 0.1,
                    elevation: 1,
                  }}
                  codeInputHighlightStyle={{
                    borderColor: colors.blackCommonColor,
                  }}
                  onCodeFilled={(code: string) => {
                    console.log("onCodeFilled ~ code:", code)
                  }}
                />

              </View>
              <View style={{ flex: 4 }}>
                <Button
                  loading={isLoading}
                  onPress={handleVerifyConfirmation}
                  buttonText={strings.verifyLabel} />
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      }
    </View>
  );
};
export default EditProfile;
