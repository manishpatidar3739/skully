
import React, { useContext, useState } from "react";
import { View } from 'react-native';
import AddCardScreenView from "./components/addcardscreen";
import { useNavigation } from "@react-navigation/native";
import * as yup from 'yup';
import apiEndPoints from "../../../utils/apiEndPoints";
import { UserContext } from "../../../utils/UserContext";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";

const AddCardScreen = (props: any) => {
    const params = props?.route?.params;
    console.log("🚀 ~ file: index.tsx:14 ~ AddCardScreen ~ params:", params)
    const navigation: any = useNavigation();
    const { userData }: any = useContext(UserContext);
    const [isLoading, setIsLoading] = useState(false);
    const [cardData, setCardData] = useState({
        cardNumber: params?.data?.attributes?.card_number,
        valid: params?.data?.attributes?.valid_thru,
        cvv: params?.data?.attributes?.cvv,
        cardholdername: params?.data?.attributes?.card_holder_name,
    });

    const cardNumberValidationSchema = yup.string().matches(
        /^(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13}|6(?:011|5[0-9]{2})[0-9]{12})$/,
        'Invalid card number'
    );
    const cardHolderNameValidationSchema = yup.string().matches(
        /^[A-Za-z\s\-\'']+$/,
        'Invalid cardholder name'
    );

    const cvvRegex = /^[0-9]{3,4}$/;

    const cardDataValidationSchema = yup.object().shape({
        cardNumber: cardNumberValidationSchema.required('Card number is required'),
        valid: yup.string()
            .test('isValidFormat', 'Invalid expiration date', (value) => {
                if (!value) return false;
                const parts = value.split('/');
                if (parts.length !== 2) return false;
                const month = parseInt(parts[0]);
                const year = parseInt(parts[1]);

                // Get the current year
                const currentYear = new Date().getFullYear();

                // Validate month and year
                const isValidMonth = month >= 1 && month <= 12;
                const isValidYear = year >= currentYear || (year >= 0 && year <= 99 && year >= currentYear % 100);

                return isValidMonth && isValidYear;
            })
            .required('Expiration date is required'),
        cvv: yup.string()
            .matches(cvvRegex, 'Invalid CVV')
            .required('CVV is required'),
        cardholdername: cardHolderNameValidationSchema.required('Cardholder name is required'),
    });

    async function handleCardData(cardnumber: any, valid: any, cvv: any, cardholdername: any) {
        setIsLoading(true);
        try {
            try {
                const header = {
                    'Content-Type': 'application/json',
                    'access-token': userData?.headers['access-token'],
                    'client': userData?.headers?.client,
                    'uid': userData?.headers?.uid
                }
                let data = {
                    "bank_card": {
                        "card_number": cardnumber,
                        "valid_thru": valid,
                        "cvv": cvv,
                        "card_holder_name": cardholdername
                    }
                };
                try {
                    let res;
                    if (params?.navType == 'isEditCard') {
                        res = await apiCall('PUT', apiEndPoints.BANK_CARD_LIST_CREATE + '/' + params?.data?.id, data, header);
                    } else {
                        res = await apiCall('POST', apiEndPoints.BANK_CARD_LIST_CREATE, data, header);
                    }
                    if (res?.data?.success === true) {
                        navigation.navigate("CardDetails")
                        setIsLoading(false);
                    } else {
                        showCustomAlertMessage('Error', res?.data.errors[0], 'danger');
                        setIsLoading(false)
                    }

                    setIsLoading(false);
                } catch (error: any) {
                    setIsLoading(false);
                    showCustomAlertMessage('Error', error.errors[0], 'danger');
                }
            } catch (error: any) {
                setIsLoading(false);
                showCustomAlertMessage('Error', 'Something went wrong', 'danger');
            }
        } catch (error: any) {
            setIsLoading(false);
            showCustomAlertMessage('Error', 'Something went wrong', 'danger');
        }
    };

    function handlebackButton() {
        navigation.goBack(null);
    };
    return (
        <View style={{ flex: 1 }}>
            <AddCardScreenView
                handlebackButton={handlebackButton}
                handleCardData={handleCardData}
                cardData={cardData}
                setCardData={setCardData}
                params={params}
                isLoading={isLoading}
                cardDataValidationSchema={cardDataValidationSchema}
            />
        </View>
    );
};
export default AddCardScreen;