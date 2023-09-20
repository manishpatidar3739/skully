
import React, { useState, useContext } from "react";
import { Alert, Linking, Platform, View } from 'react-native';
import AddNewAddressView from "./components/addnewaddress";
import { useNavigation } from "@react-navigation/native";
import strings from "../../../components/locales";
import * as yup from 'yup';
import CountryCode from "../../../components/CountryCode";
import { GOOGLE_API_KEY } from "../../../services/config";
import Geolocation from 'react-native-geolocation-service';
import Geocoder from 'react-native-geocoding';
import { PERMISSIONS, RESULTS, check, request } from "react-native-permissions";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import axios from "axios";

const AddNewAddress = (props: any) => {
    const params = props?.route?.params;
    const { userData }: any = useContext(UserContext);
    const navigation: any = useNavigation();
    const [loading, setLoading] = useState(false);
    const [localState, setLocalState] = useState({
        fullname: params?.data?.attributes?.fullname,
        phone_number: params?.data?.attributes?.phone_number,
    });
    const [isDefault, setIsDefault] = useState(params?.data?.attributes?.default);

    const [shippingAddressData, setShippingAddressData] = useState<any>({
        fullName: params?.data?.attributes?.fullname,
        phoneNumber: params?.data?.attributes?.phone_number,
        pinCode: params?.data?.attributes?.pincode,
        state: params?.data?.attributes?.state,
        city: params?.data?.attributes?.city,
        address1: params?.data?.attributes?.line1,
        latitude: "",
        longtitude: "",
        address2: params?.data?.attributes?.line2,
    });
    const atLeastFourDigitsRegex = /^\d{4,}$/;

    const shippingAddressValidationSchema = yup.object().shape({
        fullName: yup.string()
            .required(strings.fullNameRequired)
            .min(2, strings.firstNameLimit),
        phoneNumber: yup.string()
            .required(strings.phoneNumberRequired)
            .matches(/^[0-9]{10}$/, strings.phoneNumberInvalid),
        pinCode: yup
            .string()
            .required(strings.pinCodeRequired)
            .matches(atLeastFourDigitsRegex, strings.pinCodeInvalid),
        state: yup.string().required(strings.stateIsRequired),
        city: yup.string().required(strings.cityRequired),
        address1: yup.string().required(strings.addressRequired),
    });

    async function handleshippingAddress(fullName: any, phoneNumber: any, pinCode: any, state: any, city: any, address1: any, address2: any) {
        setLoading(true);
        try {
            try {
                const header = {
                    'Content-Type': 'application/json',
                    'access-token': userData.headers['access-token'],
                    'client': userData.headers.client,
                    'uid': userData.headers.uid
                }
                let data = {
                    "fullname": fullName,
                    "phone_number": phoneNumber,
                    "line1": address1,
                    "line2": address2,
                    "city": city,
                    "state": state,
                    "pincode": pinCode,
                    "isd": "+91",
                    "default": isDefault,
                }
                try {
                    let res;
                    if (params?.navType) {
                        res = await apiCall('POST', apiEndPoints.CREATE_SHIPPING_ADDRESS, data, header);
                    } else {
                        res = await apiCall('PUT', apiEndPoints.CREATE_SHIPPING_ADDRESS + '/' + params?.data?.id, data, header);
                    }
                    if (res.status == 200) {
                        setLoading(false);
                        navigation.navigate("MyAddressScreen")
                    };
                    setLoading(false);
                } catch (error: any) {
                    setLoading(false);
                    showCustomAlertMessage('Error', error.errors[0], 'danger');
                }
            } catch (error: any) {
                setLoading(false);
                showCustomAlertMessage('Error', 'Something went wrong', 'danger');
            }
        } catch (error: any) {
            setLoading(false);
            showCustomAlertMessage('Error', 'Something went wrong', 'danger');
        }
    }

    const openSettings = () => {
        if (Platform.OS === 'ios') {
            Linking.openURL('app-settings:');
        } else {
            Linking.openSettings();
        }
    };

    function handlePermission() {
        if (Platform.OS == 'ios') {
            check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE)
                .then((result: any) => {
                    switch (result) {
                        case RESULTS.UNAVAILABLE:
                            console.log('This feature is not available (on this device / in this context)');
                            break;
                        case RESULTS.DENIED:
                            Alert.alert(
                                strings.locationPermissionLabel || "",
                                strings.locationDescriptionLabel || "",
                                [
                                    { text: strings.cancelLabel, style: 'cancel' },
                                    { text: strings.openSettings, onPress: openSettings },
                                ]
                            );
                            break;
                        case RESULTS.LIMITED:
                            console.log('The permission is limited: some actions are possible');
                            break;
                        case RESULTS.GRANTED:
                            handleMyLocation();
                            break;
                        case RESULTS.BLOCKED:
                            Alert.alert(
                                strings.locationPermissionLabel || "",
                                strings.locationDescriptionLabel || "",
                                [
                                    { text: strings.cancelLabel, style: 'cancel' },
                                    { text: strings.openSettings, onPress: openSettings },
                                ]
                            );
                            break;
                    }
                })
                .catch((error) => {
                    console.log("error", error);
                });
        } else {
            request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION).then((result: any) => {
                check(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION)
                    .then((result: any) => {
                        switch (result) {
                            case RESULTS.UNAVAILABLE:
                                console.log('This feature is not available (on this device / in this context)');
                                break;
                            case RESULTS.DENIED:
                                Alert.alert(
                                    strings.locationPermissionLabel || "",
                                    strings.locationDescriptionLabel || "",
                                    [
                                        { text: strings.cancelLabel, style: 'cancel' },
                                        { text: strings.openSettings, onPress: openSettings },
                                    ]
                                );
                                break;
                            case RESULTS.LIMITED:
                                console.log('The permission is limited: some actions are possible');
                                break;
                            case RESULTS.GRANTED:
                                handleMyLocation();
                                break;
                            case RESULTS.BLOCKED:
                                if (result == 'blocked') {
                                    Alert.alert(
                                        strings.locationPermissionLabel || "",
                                        strings.locationDescriptionLabel || "",
                                        [
                                            { text: strings.cancelLabel, style: 'cancel' },
                                            { text: strings.openSettings, onPress: openSettings },
                                        ]
                                    );
                                }
                                break;
                        }
                    })
                    .catch((error) => {
                        console.log("error", error);
                    });
            });
        }
    }

    async function handleMyLocation() {
        Geolocation.getCurrentPosition(async (position: any) => {
            try {
                try {
                    const header = {
                        'Content-Type': 'application/json',
                        'access-token': userData.headers['access-token'],
                        'client': userData.headers.client,
                        'uid': userData.headers.uid
                    }
                    try {
                        const res = await apiCall('GET', apiEndPoints.GET_LOCATION + '?lat=' + position?.coords?.latitude + '&' + 'lng=' + position?.coords?.longitude, null, header);
                        if (res.status == 200) {
                            setShippingAddressData({
                                ...shippingAddressData,
                                pinCode: res?.data.raw?.postcode,
                                state: res?.data?.raw.state,
                                city: res?.data?.raw.city,
                                address1: res?.data?.address,
                                fullName: localState?.fullname,
                                phoneNumber: localState?.phone_number,
                            })
                        }
                    } catch (error: any) {
                        showCustomAlertMessage('Error', error.errors[0], 'danger');
                    }
                } catch (error: any) {
                    // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
                }
                // const response = await axios.get(
                //     `https://api.opencagedata.com/geocode/v1/json?q=${position?.coords?.latitude}+${position?.coords.longitude}&key=${GOOGLE_API_KEY}`
                // );
                // if (response?.data?.results?.length > 0) {
                //     const result = response.data.results[0];
                //     console.log(" result:", result)
                //     setShippingAddressData({
                //         ...shippingAddressData,
                //         pinCode: result.components.postcode,
                //         state: result.components.state,
                //         city: result.components.city,
                //         address1: result.formatted,
                //         fullName: localState?.fullname,
                //         phoneNumber: localState?.phone_number,
                //     })
                //     //   getAddressObject(result)
                // } else {
                //     showCustomAlertMessage('Error', 'No address found', 'danger');
                // }
            } catch (error) {
                showCustomAlertMessage('Error', 'Error fetching address', 'danger');
            }
            //   _handleLocation(position)
        },
            (error: any) => {
                console.log(" error:", error)
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
    }
    // async function _handleLocation(params: any) {
    //     const latitude = params?.coords?.latitude;
    //     const longitude = params?.coords?.longitude;
    //     Geocoder.init('0b4da5401adc477383410928433de6da', { language: "en" });
    //     Geocoder.from(latitude, longitude)
    //         .then((json: { results: { address_components: any; }[]; }) => {
    //             console.log("json:", json)
    //             var data = json?.results[0].address_components;
    //             getAddressObject(data)
    //         })
    //         .catch((error: any) => {
    //             console.log("Geocoder error:", error)
    //         }
    //         );
    // }
    // function getAddressObject(address_components: any[] ) {
    //     var ShouldBeComponent: any = {
    //         home: ["street_number"],
    //         postal_code: ["postal_code"],
    //         street: ["street_address", "route"],
    //         region: [
    //             "administrative_area_level_1",
    //             "administrative_area_level_2",
    //             "administrative_area_level_3",
    //             "administrative_area_level_4",
    //             "administrative_area_level_5"
    //         ],
    //         city: [
    //             "locality",
    //             "sublocality",
    //             "sublocality_level_1",
    //             "sublocality_level_2",
    //             "sublocality_level_3",
    //             "sublocality_level_4"
    //         ],
    //         country: ["country"]
    //     };
    //     var address: any = {
    //         home: "",
    //         postal_code: "",
    //         street: "",
    //         region: "",
    //         city: "",
    //         country: ""
    //     };
    //     address_components.forEach((component: any) => {
    //         for (var shouldBe in ShouldBeComponent) {
    //             if (ShouldBeComponent[shouldBe].indexOf(component.types[0]) !== -1) {
    //                 address[shouldBe] = component.long_name;
    //             }
    //         }
    //     });
    //     const homeAddress = address.street + ' ' + ' ' + address.region + ' ' + address.city + ' ' +
    //         address.country + ' ' + address.postal_code
    //     console.log("homeAddress:", homeAddress)

    // }

    function handlebackButton() {
        navigation.goBack(null);
    };

    function handleSetDefault() {
        setIsDefault(!isDefault)
    }
    return (
        <View style={{ flex: 1 }}>
            <AddNewAddressView
                handlebackButton={handlebackButton}
                handleSetDefault={handleSetDefault}
                isDefault={isDefault}
                handleshippingAddress={handleshippingAddress}
                shippingAddressData={shippingAddressData}
                setShippingAddressData={setShippingAddressData}
                handleMyLocation={handlePermission}
                loading={loading}
                setLocalState={setLocalState}
                localState={localState}
                navigationType={params?.navType}
                shippingAddressValidationSchema={shippingAddressValidationSchema}
            />
        </View>
    );
};
export default AddNewAddress;