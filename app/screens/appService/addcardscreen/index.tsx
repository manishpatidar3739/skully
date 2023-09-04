
import React, { useState } from "react";
import { Alert, Linking, Platform, View } from 'react-native';
import AddCardScreenView from "./components/addcardscreen";
import { useNavigation } from "@react-navigation/native";
import strings from "../../../components/locales";
import * as yup from 'yup';

const AddCardScreen = ({ props }: any) => {
    const navigation: any = useNavigation();
    const [loading, setLoading] = useState(false);
    const [cardData, setCardData] = useState({
        cardNumber:"",
        valid:"",
        cvv:"",
        cardholderNumber:"",
    });
    const cardDataValidationSchema = yup.object().shape({
        cardNumber: yup.string().required(strings.cardNumberRequired),
        valid: yup.string().required(strings.validRequired),
        cvv: yup.string().required(strings.cvvRequired),
        cardholderNumber: yup.string().required(strings.cardHolderNumberRequired),
    });

    async function handleCardData() {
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
                loading={loading}
                cardDataValidationSchema={cardDataValidationSchema}
            />
        </View>
    );
};
export default AddCardScreen;