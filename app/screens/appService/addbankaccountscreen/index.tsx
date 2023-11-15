
import React, { useContext, useEffect, useState } from "react";
import { View } from 'react-native';
import AddBankAccountScreenView from "./components/addbankaccountscreen";
import { useNavigation } from "@react-navigation/native";
import * as yup from 'yup';
import apiEndPoints from "../../../utils/apiEndPoints";
import { UserContext } from "../../../utils/UserContext";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { useStripe } from "@stripe/stripe-react-native";

const AddBankAccountScreen = (props: any) => {
    const params = props?.route?.params;
    const navigation: any = useNavigation();
    const { userData }: any = useContext(UserContext);
    const [isLoading, setIsLoading] = useState(false);
    const [accountType, setAccountType] = useState('01');

    const { createToken } = useStripe();

    function capitalizeFirstLetter(string: any) {
        if (string) {
            return string?.charAt(0).toUpperCase() + string?.slice(1);
        }
    };
    const [accountTypePlaceholder, setAccountTypePlaceholder] = useState(params?.data.attributes?.account_type ? capitalizeFirstLetter(params?.data.attributes?.account_type) : 'Saving');
    const [bankData, setBankData] = useState({
        bankholdername: params?.data?.attributes?.account_holder_name,
        bankname: params?.data?.attributes?.bank_name,
        accountnumber: params?.data.attributes?.account_number,
        ifsccode: params?.data.attributes?.ifsc,
    });

    // useEffect(() => {
    //     handleID()
    // }, [])
    // function handleID() {
    //     createToken({
    //         type: 'BankAccount',
    //         routingNumber: "021000021",
    //         accountNumber: "000123456789",
    //         currency: 'usd',
    //         accountHolderName: "Deepak",
    //         country: 'US',
    //         accountHolderType: 'Individual'
    //     })
    //         .then(result => {
    //             console.log("createBankAccountToken ~ result:", result)
    //         })
    //         .catch(error => {
    //             console.error(error);
    //         });

    // }
    const bankDataValidationSchema = yup.object().shape({
        bankholdername: yup.string()
            .matches(/^[A-Za-z\s]+$/, 'Invalid bank holder name')
            .required('Bank holder name is required'),
        bankname: yup.string()
            .min(2, 'Bank name is too short')
            .max(50, 'Bank name is too long')
            .required('Bank name is required'),
        accountnumber: yup.string()
            .matches(/^\d{6,11}$/, 'Account number must be 6 to 11 digits')
            .required('Account number is required'),
        ifsccode: yup.string()
            .matches(/^[A-Z]{4}\d{7}$/, 'Invalid IFSC code')
            .required('IFSC code is required'),
    });

    const accountMapping = {
        '01': 'saving',
        '02': 'current',
        // Add more mappings as needed
    };
    function getAccountName(accountCode: string) {
        // @ts-ignore
        return accountMapping[accountCode] || 'Unknown Account'; // Returns 'Unknown Account' for unknown codes
    };

    async function handleBankData(bankholdername: any, bankname: any, accountnumber: any, ifsccode: any) {
        console.log("bankholdername:", bankholdername, bankname, accountnumber, ifsccode)
        console.log("accountType", getAccountName(accountType))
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
                    "bank_account": {
                        "account_holder_name": bankholdername,
                        "bank_name": bankname,
                        "account_number": accountnumber,
                        "ifsc": ifsccode,
                        "account_type": getAccountName(accountType)
                    }
                };
                try {
                    let res;
                    if (params?.navType == 'isEditBank') {
                        res = await apiCall('PUT', apiEndPoints.BANK_LIST_CREATE + '/' + params?.data?.id, data, header);
                    } else {
                        res = await apiCall('POST', apiEndPoints.BANK_LIST_CREATE, data, header);
                    }
                    if (res?.data?.success === true) {
                        // Collect bank account information
                        createToken({ type: 'BankAccount', routingNumber: "021000021", accountNumber: accountnumber, currency: 'usd', accountHolderName: bankholdername, country: 'US', accountHolderType: 'Individual' })
                            .then(result => {
                                console.log("createBankAccountToken ~ result:", result)
                            })
                            .catch(error => {
                                console.error(error);
                            });

                        navigation.navigate("BankAccountList")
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
            <AddBankAccountScreenView
                handlebackButton={handlebackButton}
                accountTypePlaceholder={accountTypePlaceholder}
                setAccountType={setAccountType}
                handleBankData={handleBankData}
                bankData={bankData}
                setBankData={setBankData}
                params={params}
                isLoading={isLoading}
                bankDataValidationSchema={bankDataValidationSchema}
            />
        </View>
    );
};
export default AddBankAccountScreen;