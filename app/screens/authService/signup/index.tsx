
import React, { useContext, useEffect, useRef, useState } from "react";
import { Alert, Dimensions, FlatList, Image, KeyboardAvoidingView, ScrollView, Text, View } from 'react-native';
import SignUpView from "./components/signupEmail";
import { useNavigation } from "@react-navigation/native";
import strings from "../../../components/locales";
import * as yup from 'yup';
import { useAuth } from "../../../contexts/Auth";
import { TouchableOpacity } from "react-native";
import styles from "./components/styles";
import { BACK_ICON, CROSS_ICON, CROSS_MODAL_ICON, LINE_IMAGE, RIGHT_ICON, SEARCH_ICON } from "../../../theme/constantImages";
import { colors } from "../../../theme/colors";
import SelectHatView from "./components/selectHat";
import CountryCode from "../../../components/CountryCode";
import { verticalScale } from "../../../utils/scale";
import { apiCall } from "../../../utils/httpClient";
import apiEndPoints from "../../../utils/apiEndPoints";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import { DimensionsScale } from "../../../theme/Dimensions";
import { Modalize } from 'react-native-modalize';
import RNTextInput from "../../../components/Input/RNTextInput";
import moment from "moment";
import { BASEURL } from "../../../services/config";
import { ImageBackground } from "react-native";
import Modal from "react-native-modal";
import { Platform } from "react-native";
import jwt_decode from 'jwt-decode';
import AsyncStorage from "@react-native-async-storage/async-storage";

const SignUp = (props: any) => {
    const auth = useAuth();
    const params = props?.route?.params;
    const { setUserData, userData }: any = useContext(UserContext);

    const [interestList, setInterestList] = useState([]);

    const navigation: any = useNavigation();
    const [loading, setLoading] = useState(false);
    const [isHatSelected, setIsHatSelected] = useState(0);
    const [filterCountryData, setFilterCountryData] = useState<any>(CountryCode);

    let decodedToken: any;
    let email: any;
    let trimmedEmail: any;
    let name: any;
    if (params?.isAppleProvider) {
        decodedToken = jwt_decode(params?.data?.identityToken ? params?.data?.identityToken : '');
        email = decodedToken?.email; // Email
        name = params?.data?.fullName?.givenName ? params?.data?.fullName?.givenName + ' ' + params?.data?.fullName?.familyName : email.split('@')[0]; // Email
        trimmedEmail = email ? email.split('@')[0] : "";
    }
    if (params?.isGoogleProvider) {
        email = params?.data?.user?.email; // Email
        name = params?.data?.user?.name; // Email
        trimmedEmail = params?.data?.user?.email ? params?.data?.user?.email.split('@')[0] : null;
    }

    const [registrationData, setRegistrationData] = useState({
        email: email,
        password: "",
        confirmPassword: "",
        username: trimmedEmail,
        name: name,
        date: "",
        mobileNumber: "",
    });
    console.log("🚀 ~ file: index.tsx:202 ~ handleContinue ~ registrationData:", registrationData)

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [countryModal, setCountryModal] = useState(false);
    const [countryCodeSearch, setCountryCodeSearch] = useState('');
    const [selectedCountryCode, setSelectedCountryCode] = useState('+1');

    const registrationValidationSchema = yup.object().shape({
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
            .required(strings.nameRequired)
            .min(2, strings.firstNameLimit),
        mobileNumber: yup.string()
            // .required(strings.mobileNumberRequired)
            // .matches(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im, strings.mobileNumberInvalid),
            .matches(/^[0-9]{10}$/, strings.mobileNumberInvalid),
        // date: yup.string()
        //     .required(strings.dobError),
    });
    const registrationSSOValidationSchema = yup.object().shape({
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
        mobileNumber: yup.string()
            // .required(strings.mobileNumberRequired)
            // .matches(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im, strings.mobileNumberInvalid),
            .matches(/^[0-9]{10}$/, strings.mobileNumberInvalid),
        // date: yup.string()
        //     .required(strings.dobError),
    });

    useEffect(() => {
        handleHatTypes()
    }, [])
    // useEffect(() => {
    //     setRegistrationData({
    //         email: email,
    //         password: "",
    //         confirmPassword: "",
    //         username: trimmedEmail,
    //         name: name,
    //         date: "",
    //         mobileNumber: "",
    //     })
    // }, [interestList])

    async function handleHatTypes() {
        try {
            const header = {
                'Content-Type': 'application/json'
            }
            try {
                const res = await apiCall('GET', apiEndPoints.HAT_TYPES, null, header);
                if (res.status == 200) {
                    setInterestList(res?.data?.data)
                }
            } catch (error: any) {
                showCustomAlertMessage('Error', error.errors[0], 'danger');
            }
        } catch (error: any) {
            showCustomAlertMessage('Error', 'Something went wrong', 'danger');
        }
    }

    async function handleRegistration() {
        setIsHatSelected(1);
    }

    async function handleContinue() {
        const checking = interestList.filter((val: any) => val.isSelected == true)
        if (checking?.length > 0) {
            let arrayOfObjects: { hat_type_id: any; }[] = [];
            if (interestList.length) {
                const hatType = interestList.filter((val: any) => val.isSelected == true).map((filteredObj: any) => filteredObj.id)
                arrayOfObjects = hatType.map(value => ({ hat_type_id: value }));
            };
            try {
                setLoading(true);
                let data = {
                    "email": registrationData.email,
                    "name": registrationData.name,
                    "username": registrationData.username,
                    // "birthday": moment(registrationData.date).format('DD/MM/YYYY'),
                    "password": registrationData.password,
                    "phone_number": registrationData.mobileNumber,
                    "user_favorite_hat_types_attributes": arrayOfObjects,
                    "isd": selectedCountryCode
                };
                const header = {
                    'Content-Type': 'application/json'
                }
                const userInfo: any = params?.data;
                let google_data = {
                    "uid": userInfo?.user.email,
                    "user_info": {
                        "email": userInfo?.user.email,
                        "profile_picture_url": userInfo?.user.photo,
                        "username": registrationData?.username,
                        "name": userInfo?.user.name ? userInfo?.user.name : registrationData?.name,
                        // "birthday": moment(registrationData?.date).format('DD/MM/YYYY'),
                        "phone_number": registrationData?.mobileNumber,
                        "isd": selectedCountryCode,
                        "user_favorite_hat_types_attributes": arrayOfObjects,
                    },
                    "id_token": userInfo?.idToken,
                    "provider": "google",
                }
                let apple_data = {
                    "uid": userInfo?.email ? userInfo?.email : email,
                    "user_info": {
                        "email": userInfo?.email ? userInfo?.email : email,
                        "profile_picture_url": null,
                        "username": registrationData?.username,
                        // "birthday": moment(registrationData?.date).format('DD/MM/YYYY'),
                        "name": userInfo?.fullName?.givenName ? userInfo?.fullName?.givenName + ' ' + userInfo?.fullName?.familyName : registrationData?.name,
                        "phone_number": registrationData?.mobileNumber,
                        "isd": selectedCountryCode,
                        "user_favorite_hat_types_attributes": arrayOfObjects,
                    },
                    "id_token": userInfo?.identityToken,
                    "provider": "apple",
                }

                let res: any;
                if (params?.isGoogleProvider) {
                    res = await apiCall('POST', apiEndPoints.GOOGLE_APPLE_SIGNIN, google_data, header);
                    if (res.status == 200) {
                        setLoading(false);
                        await auth.signIn(res.headers.authorization);
                        await AsyncStorage.setItem('userToken', JSON.stringify(res.headers.authorization));
                        await AsyncStorage.setItem('userData', JSON.stringify(res));
                        await setUserData(res);
                        navigation.push("HomeTab")
                        setIsHatSelected(0);
                        setRegistrationData({
                            email: "",
                            password: "",
                            confirmPassword: "",
                            username: "",
                            name: "",
                            date: "",
                            mobileNumber: "",
                        })
                    };
                } else if (params?.isAppleProvider) {
                    console.log("apple_data:", apple_data)
                    res = await apiCall('POST', apiEndPoints.GOOGLE_APPLE_SIGNIN, apple_data, header);
                    console.log("GOOGLE_APPLE_SIGNIN ~ res:", res)
                    if (res.status == 200) {
                        setLoading(false);
                        await auth.signIn(res.headers.authorization);
                        await AsyncStorage.setItem('userToken', JSON.stringify(res.headers.authorization));
                        await AsyncStorage.setItem('userData', JSON.stringify(res));
                        await setUserData(res);
                        navigation.push("HomeTab")
                        setIsHatSelected(0);
                        setRegistrationData({
                            email: "",
                            password: "",
                            confirmPassword: "",
                            username: "",
                            name: "",
                            date: "",
                            mobileNumber: "",
                        })
                    };
                }
                else {
                    res = await apiCall('POST', apiEndPoints.USER_SIGNUP, data, header);
                    if (res.status == 200) {
                        setLoading(false);
                        setIsHatSelected(0);
                        setRegistrationData({
                            email: "",
                            password: "",
                            confirmPassword: "",
                            username: "",
                            name: "",
                            date: "",
                            mobileNumber: "",
                        })
                        showCustomAlertMessage('Success', 'Email successfully send to your email address', 'success');
                        navigation.navigate("OtpVerification", { confirmation_token: res?.headers?.confirmation_token });
                    }
                }
            } catch (error: any) {
                setLoading(false);
                console.log("error:", error)
                showCustomAlertMessage('Error', 'Something went wrong', 'danger');
            }
        } else {
            showCustomAlertMessage('Error', 'Select atleast one interest', 'danger');
        }
    }

    function handleInterest(item: any, index: any) {
        const itemsArray: any = [...interestList];
        itemsArray[index].isSelected = !itemsArray[index].isSelected;
        setInterestList(itemsArray);
    };

    function handleRenderItem({ item, index }: any) {
        return (
            <>
                <TouchableOpacity onPress={() => handleInterest(item, index)} style={styles.mainContainList}>
                    <View style={[styles.imageViewStyle, { backgroundColor: item.isSelected ? colors.commonWhiteColor : colors.darkGreyColor }]}>
                        <ImageBackground
                            imageStyle={{ borderRadius: 8 }}
                            style={{
                                width: DimensionsScale.width / 2.4,
                                height: DimensionsScale.height / 4.8,
                                backgroundColor: colors.darkGreyColor,
                                justifyContent: "flex-end",
                                alignItems: "center",
                                borderRadius: 8,
                            }} source={{ uri: item?.attributes?.picture_url }}>
                            <View style={styles.crossIconView}>
                                <Image resizeMethod={'auto'} resizeMode="contain" style={[styles.crossIconStyle, { tintColor: item.isSelected ? colors.commonWhiteColor : colors.blackCommonColor }]} source={item.isSelected ? CROSS_ICON : RIGHT_ICON} />
                            </View>
                            <Text style={styles.itemTitleStyle}>{item?.attributes?.name}</Text>
                        </ImageBackground>
                    </View>
                </TouchableOpacity>
            </>
        )
    };
    function handlebackButton() {
        navigation.goBack(null);
    };
    function handleSelectHatBack() {
        setInterestList([]);
        handleHatTypes();
        setIsHatSelected(0);
    };

    // const modalizeRef = useRef<Modalize>(null);

    const onOpen = () => {
        // modalizeRef.current?.open();
        setCountryModal(true)
    };

    function handleCountryCode(item: any) {
        setCountryCodeSearch("");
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

    return (
        <View style={{ flex: 1 }}>
            {isHatSelected === 1 ?
                <SelectHatView
                    handleSelectHatBack={handleSelectHatBack}
                    interestList={interestList}
                    handleRenderItem={handleRenderItem}
                    handleContinue={handleContinue}
                    loading={loading}
                /> :
                <SignUpView
                    handlebackButton={handlebackButton}
                    showPassword={showPassword}
                    showConfirmPassword={showConfirmPassword}
                    setShowPassword={setShowPassword}
                    setShowConfirmPassword={setShowConfirmPassword}
                    handleRegistration={handleRegistration}
                    registrationData={registrationData}
                    setRegistrationData={setRegistrationData}
                    loading={loading}
                    selectedCountryCode={selectedCountryCode}
                    registrationValidationSchema={registrationValidationSchema}
                    registrationSSOValidationSchema={registrationSSOValidationSchema}
                    handleCountryCode={onOpen}
                    params={params}
                />
            }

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


        </View>
    );
};
export default SignUp;