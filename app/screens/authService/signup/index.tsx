
import React, { useContext, useEffect, useState } from "react";
import { Alert, Image, Text, View } from 'react-native';
import SignUpView from "./components/signupEmail";
import { useNavigation } from "@react-navigation/native";
import strings from "../../../components/locales";
import * as yup from 'yup';
import { useAuth } from "../../../contexts/Auth";
import { TouchableOpacity } from "react-native";
import styles from "./components/styles";
import { CAP_ICON, CROSS_ICON, RIGHT_ICON } from "../../../theme/constantImages";
import { colors } from "../../../theme/colors";
import SelectHatView from "./components/selectHat";
import { verticalScale } from "../../../utils/scale";
import { fonts } from "../../../theme/Fonts";
import { apiCall } from "../../../utils/httpClient";
import apiEndPoints from "../../../utils/apiEndPoints";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";

const SignUp = ({ props }: any) => {
    const auth = useAuth();
    const { setUserData, userData }: any = useContext(UserContext);

    // const [interestList, setInterestList] = useState([]);
    const [interestList, setInterestList] = useState([
        { id: '1', isSelected: false, image: CAP_ICON, title: "Fitted" },
        { id: '2', isSelected: false, image: CAP_ICON, title: "Fitted" },
        { id: '3', isSelected: false, image: CAP_ICON, title: "Fitted" },
        { id: '3', isSelected: false, image: CAP_ICON, title: "Fitted" },
        { id: '3', isSelected: false, image: CAP_ICON, title: "Fitted" },
        { id: '3', isSelected: false, image: CAP_ICON, title: "Fitted" },
    ]);

    const navigation: any = useNavigation();
    const [loading, setLoading] = useState(false);
    const [isHatSelected, setIsHatSelected] = useState(0);
    const [registrationData, setRegistrationData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
        username: "",
        name: "",
        date: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
            .required(strings.firstNameRequired)
            .min(2, strings.firstNameLimit),
        date: yup.string()
            .required(strings.dobError),
    });

    useEffect(() =>{
    //  handleHatTypes()
    },[])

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
            } catch (error:any) {
                showCustomAlertMessage('Error', error.errors[0], 'danger');
            }
        } catch (error: any) {
            console.log("🚀 ~ file: index.tsx:84 ~ handleRegistration ~ error:", error)
            showCustomAlertMessage('Error', 'Something went wrong', 'danger');
        }
    }

    async function handleRegistration(email: string, password: string, username: string, name: string, date: any) {
        setIsHatSelected(1);
    }

   async function handleContinue() {
         try {
            setLoading(true);
            let data = {
                "email": registrationData.email,
                "name": registrationData.name,
                "username": registrationData.username,
                "birthday": registrationData.date,
                "password": registrationData.password,
                "confirm_success_url":"/demo-confirm-success-irl"
            }
            const header = {
                'Content-Type': 'application/json'
            }
            try {
                const res = await apiCall('POST', apiEndPoints.USER_SIGNUP, data, header);
                console.log("🚀 ~ file: index.tsx:87 ~ handleContinue ~ res:", res.headers.confirmation_token)
                if (res.status == 200) {
                    setLoading(false);
                    showCustomAlertMessage('Success !!', 'Email successfully send to your email address', 'success');
                    navigation.navigate("OtpVerification", { confirmation_token: res?.headers?.confirmation_token });
                }
            } catch (error:any) {
                setLoading(false);
                showCustomAlertMessage('Error', error.errors[0], 'danger');
            }
        } catch (error: any) {
            setLoading(false);
            console.log("🚀 ~ file: index.tsx:84 ~ handleRegistration ~ error:", error)
            showCustomAlertMessage('Error', 'Something went wrong', 'danger');
        }
    }


    function handleInterest(item: any, index: any) {
        const itemsArray = [...interestList];
        console.log("old itemsArray:", itemsArray)
        itemsArray[index].isSelected = !itemsArray[index].isSelected;
        console.log("new itemsArray:", itemsArray)
        setInterestList(itemsArray);
    };

    function handleRenderItem({ item, index }: any) {
        console.log("🚀 ~ file: index.tsx:141 ~ handleRenderItem ~ item:", item)
        return (
            <>
                <TouchableOpacity onPress={() => handleInterest(item, index)} style={styles.mainContainList}>
                    <View style={[styles.imageViewStyle, { backgroundColor: item.isSelected ? colors.commonWhiteColor : colors.darkGreyColor }]}>
                        <View style={styles.crossIconView}>
                            <Image resizeMethod={'auto'} resizeMode="contain" style={styles.crossIconStyle} source={ item.isSelected ? CROSS_ICON: RIGHT_ICON} />
                        </View>
                        <View style={styles.imageItemContainer}>
                            <Image resizeMethod={'auto'} resizeMode="contain" style={styles.mainImageStyle} source={item.image} />
                        </View>
                        <View style={{ flex: 1.2 }}>
                            <Text style={styles.itemTitleStyle}>{item?.title}</Text>
                        </View>
                    </View>
                </TouchableOpacity>
            </>
        )
    }
    function handlebackButton() {
        navigation.goBack(null);
    };
    function handleSelectHatBack() {
        setIsHatSelected(0);
    };

    return (
        <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
            {isHatSelected === 1 ?
                <SelectHatView
                    isHatSelected={isHatSelected}
                    setIsHatSelected={setIsHatSelected}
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
                    registrationValidationSchema={registrationValidationSchema}
                />
            }
        </View>
    );
};
export default SignUp;