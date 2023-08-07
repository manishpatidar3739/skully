
import React, { useState } from "react";
import { Alert, Image, View } from 'react-native';
import SignUpView from "./components/signupEmail";
import { useNavigation } from "@react-navigation/native";
import strings from "../../../components/locales";
import * as yup from 'yup';
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { useAuth } from "../../../contexts/Auth";
import { TouchableOpacity } from "react-native";
import styles from "./components/styles";
import { HAT_ICON,HAT_ICON_1,HAT_ICON_2 } from "../../../theme/constantImages";
import { colors } from "../../../theme/colors";

const SignUp = ({ props }: any) => {
    const auth = useAuth();
    const [interestList, setInterestList] = useState([
        { id: '1', isSelected: false, image: HAT_ICON  },
        { id: '2', isSelected: false, image: HAT_ICON_1  },
        { id: '3', isSelected: false, image: HAT_ICON_2  },
        { id: '3', isSelected: false, image: HAT_ICON  },
        { id: '3', isSelected: false, image: HAT_ICON_2  },
        { id: '3', isSelected: false, image: HAT_ICON_1  },
    ]);

    const navigation: any = useNavigation();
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
        try {
            // let data = {
            //     login: email,
            //     password: password,
            //     username: username,
            //     name: name,
            //     date: date,
            // }
            // const header = {
            //   'Content-Type': 'application/json'
            // }
            // const res = await apiCall('POST', apiEndPoints.USER_SIGN_IN, params, header);
            // console.log("🚀 ~ file: index.tsx:49 ~ handleLogin ~ res:", res)
            showCustomAlertMessage('Success !!', 'Successfully login', 'success');
            await auth.signIn('@token');
            // await auth.signIn(res.token);
            // await AsyncStorage.setItem('userData', JSON.stringify(res));
            // await AsyncStorage.setItem('userToken', JSON.stringify(res.token));
            // await setUserData(res);
        } catch (error: any) {
            console.log("🚀 ~ file: index.tsx:62 ~ handleLogin ~ error:", error)
            showCustomAlertMessage('Error', 'Something went wrong', 'danger');
        }
    }


    function handleInterest(item:any, index:any) {
        const itemsArray = [...interestList];
        itemsArray[index].isSelected = !itemsArray[index].isSelected;
        setInterestList(itemsArray);
    }

    function handleRenderItem({item, index}:any) {
        return (
            <>
                <TouchableOpacity onPress={() => handleInterest(item, index)} style={styles.mainContainList}>
                    <View
                        style={[styles.imageViewStyle, { borderColor: item.isSelected ? colors.primaryTextColor : 'transparent' }]}>
                        <Image resizeMethod={'auto'} resizeMode="contain" style={styles.mainImageStyle} source={item.image} />
                    </View>
                </TouchableOpacity>
            </>
        )
    }
    function handlebackButton() {
        navigation.goBack(null);
    }
    return (
        <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
            <SignUpView
                handlebackButton={handlebackButton}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                handleRegistration={handleRegistration}
                registrationData={registrationData}
                setRegistrationData={setRegistrationData}
                interestList={interestList}
                handleRenderItem={handleRenderItem}
                registrationValidationSchema={registrationValidationSchema}
            />
        </View>
    );
};
export default SignUp;