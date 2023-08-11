
import React, { useState } from "react";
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

const SignUp = ({ props }: any) => {
    const auth = useAuth();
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
        username: "",
        name: "",
        date: "",
    });
    const [showPassword, setShowPassword] = useState(false);

    const registrationValidationSchema = yup.object().shape({
        email: yup
            .string()
            .matches(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter valid email')
            .required(strings.emailIsRequired),
        password: yup
            .string()
            .min(8, ({ min }) => `Password must be at least ${min} characters`)
            .required(strings.passwordIsRequired),
        username: yup.string()
            .matches(/^\S*$/, strings.noWhiteSpaceAllowed)
            .required(strings.usernameRequired),
        name: yup.string()
            .required(strings.firstNameRequired)
            .min(2, strings.firstNameLimit),
        date: yup.string()
            .required(strings.dobError),
    });

    async function handleRegistration(email: string, password: string, username: string, name: string, date: any) {
        setIsHatSelected(1);
        // try {
        //     setLoading(true);
        //     let data = {
        //         "email": email,
        //         "username": username,
        //         "birthday": date,
        //         "password": password
        //     }
        //     const header = {
        //         'Content-Type': 'application/json'
        //     }
        //     try {
        //         const res = await apiCall('POST', apiEndPoints.USER_SIGNUP, data, header);
        //     console.log("apiCall res:", res)

        //         if (res.status == 'success') {
        //             setLoading(false);
        //             navigation.navigate("OtpVerification")
        //         }
        //     } catch (error:any) {
        //         setLoading(false);
        //         showCustomAlertMessage('Error', error.errors[0], 'danger');
        //     }
        // } catch (error: any) {
        //     console.log("🚀 ~ file: index.tsx:84 ~ handleRegistration ~ error:", error)
        //     showCustomAlertMessage('Error', 'Something went wrong', 'danger');
        // }
    }

    function handleContinue(params: any) {

    }


    function handleInterest(item: any, index: any) {
        const itemsArray = [...interestList];
        itemsArray[index].isSelected = !itemsArray[index].isSelected;
        setInterestList(itemsArray);
    }

    function handleRenderItem({ item, index }: any) {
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
                            <Text style={styles.itemTitleStyle}>{item.title}</Text>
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
                /> :
                <SignUpView
                    handlebackButton={handlebackButton}
                    showPassword={showPassword}
                    setShowPassword={setShowPassword}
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