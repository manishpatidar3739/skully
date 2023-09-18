
import React, { useContext, useEffect, useRef, useState } from "react";
import { Alert, Dimensions, FlatList, Image, KeyboardAvoidingView, Text, View } from 'react-native';
import SignUpView from "./components/signupEmail";
import { useNavigation } from "@react-navigation/native";
import strings from "../../../components/locales";
import * as yup from 'yup';
import { useAuth } from "../../../contexts/Auth";
import { TouchableOpacity } from "react-native";
import styles from "./components/styles";
import { CROSS_ICON, CROSS_MODAL_ICON, HAT_TYPES_OVERLAY, LINE_IMAGE, RIGHT_ICON, SEARCH_ICON } from "../../../theme/constantImages";
import { colors } from "../../../theme/colors";
import SelectHatView from "./components/selectHat";
import CountryCode from "../../../components/CountryCode";
import { verticalScale } from "../../../utils/scale";
import { fonts } from "../../../theme/Fonts";
import { apiCall } from "../../../utils/httpClient";
import apiEndPoints from "../../../utils/apiEndPoints";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import { DimensionsScale } from "../../../theme/Dimensions";
import { Modalize } from 'react-native-modalize';
import RNTextInput from "../../../components/Input/RNTextInput";
import { Platform } from "react-native";
import moment from "moment";
import { BASEURL } from "../../../services/config";
import { ImageBackground } from "react-native";
const SignUp = ({ props }: any) => {
    const auth = useAuth();
    const { setUserData, userData }: any = useContext(UserContext);

    const [interestList, setInterestList] = useState([]);

    const navigation: any = useNavigation();
    const [loading, setLoading] = useState(false);
    const [isHatSelected, setIsHatSelected] = useState(0);
    const [filterCountryData, setFilterCountryData] = useState<any>(CountryCode);
    const [registrationData, setRegistrationData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
        username: "",
        name: "",
        date: "",
        mobileNumber: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [countryCodeSearch, setCountryCodeSearch] = useState('');
    const [selectedCountryCode, setSelectedCountryCode] = useState('+91');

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
            .required(strings.mobileNumberRequired)
            // .matches(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im, strings.mobileNumberInvalid),
            .matches(/^[0-9]{10}$/, strings.mobileNumberInvalid),
        date: yup.string()
            .required(strings.dobError),
    });

    // const phoneRegex = /^\+[1-9]\d{1,14}$/;

    useEffect(() => {
        handleHatTypes()
    }, [])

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
                "birthday": moment(registrationData.date).format('DD/MM/YYYY'),
                "password": registrationData.password,
                "phone_number": registrationData.mobileNumber,
                "user_favorite_hat_types_attributes": arrayOfObjects,
                "isd": selectedCountryCode
            };
            const header = {
                'Content-Type': 'application/json'
            }
            try {
                const res = await apiCall('POST', apiEndPoints.USER_SIGNUP, data, header);
                if (res.status == 200) {
                    setLoading(false);
                    showCustomAlertMessage('Success !!', 'Email successfully send to your email address', 'success');
                    navigation.navigate("OtpVerification", { confirmation_token: res?.headers?.confirmation_token });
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
                            }} source={{ uri: BASEURL + item?.attributes?.picture_url }}>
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
                    handleCountryCode={onOpen}
                />
            }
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
export default SignUp;