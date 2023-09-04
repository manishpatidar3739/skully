
import React, { useState } from "react";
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

const AddNewAddress = ({ props }: any) => {
    const navigation: any = useNavigation();
    const [loading, setLoading] = useState(false);
    const [shippingAddressData, setShippingAddressData] = useState({
        fullName: "",
        phoneNumber: "",
        pinCode: "",
        state: "",
        city: "",
        address1: "",
        latitude: "",
        longtitude: "",
    });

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
            .matches(/^\d{4}$/, strings.pinCodeInvalid),
        state: yup.string().required(strings.stateIsRequired),
        city: yup.string().required(strings.cityRequired),
        address1: yup.string().required(strings.addressRequired),
    });

    async function handleshippingAddress() {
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
                            request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE).then((result: any) => {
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
                            });
                            break;
                        case RESULTS.LIMITED:
                            console.log('The permission is limited: some actions are possible');
                            break;
                        case RESULTS.GRANTED:
                            handleMyLocation();
                            break;
                        case RESULTS.BLOCKED:
                            request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE).then((result) => {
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
                            });
                            break;
                    }
                })
                .catch((error) => {
                    console.log("error", error);
                });
        } else {
            check(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION)
                .then((result: any) => {
                    console.log("🚀 ~ file: index.tsx:62 ~ .then ~ result:", result)
                    switch (result) {
                        case RESULTS.UNAVAILABLE:
                            console.log('This feature is not available (on this device / in this context)');
                            break;
                        case RESULTS.DENIED:
                            request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION).then((result: any) => {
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
                            });
                            break;
                        case RESULTS.LIMITED:
                            console.log('The permission is limited: some actions are possible');
                            break;
                        case RESULTS.GRANTED:
                            handleMyLocation();
                            break;
                        case RESULTS.BLOCKED:
                            request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION).then((result) => {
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
                            });
                            break;
                    }
                })
                .catch((error) => {
                    console.log("error", error);
                });
        }
    }

    function handleMyLocation() {
        Geolocation.getCurrentPosition(
            (position: any) => {
                _handleLocation(position)
            },
            (error: any) => {
                console.log(" error:", error)
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
    }
    async function _handleLocation(params: any) {
        const latitude = params?.coords?.latitude;
        const longitude = params?.coords?.longitude;
        Geocoder.init(GOOGLE_API_KEY, { language: "en" });
        Geocoder.from(latitude, longitude)
            .then((json: { results: { address_components: any; }[]; }) => {
                console.log("json:", json)
                var data = json?.results[0].address_components;
                getAddressObject(data, latitude, longitude)
            })
            .catch((error: any) => {
                console.log("Geocoder error:", error)
            }
            );
    }
    function getAddressObject(address_components: any[], latitude: any, longitude: any) {
        var ShouldBeComponent: any = {
            home: ["street_number"],
            postal_code: ["postal_code"],
            street: ["street_address", "route"],
            region: [
                "administrative_area_level_1",
                "administrative_area_level_2",
                "administrative_area_level_3",
                "administrative_area_level_4",
                "administrative_area_level_5"
            ],
            city: [
                "locality",
                "sublocality",
                "sublocality_level_1",
                "sublocality_level_2",
                "sublocality_level_3",
                "sublocality_level_4"
            ],
            country: ["country"]
        };
        var address: any = {
            home: "",
            postal_code: "",
            street: "",
            region: "",
            city: "",
            country: ""
        };
        address_components.forEach((component: { types: any[]; long_name: any; }) => {
            for (var shouldBe in ShouldBeComponent) {
                if (ShouldBeComponent[shouldBe].indexOf(component.types[0]) !== -1) {
                    address[shouldBe] = component.long_name;
                }
            }
        });
        const homeAddress = address.street + ' ' + ' ' + address.region + ' ' + address.city + ' ' +
            address.country + ' ' + address.postal_code
        console.log("homeAddress:", homeAddress)

    }

    function handlebackButton() {
        navigation.goBack(null);
    };
    return (
        <View style={{ flex: 1 }}>
            <AddNewAddressView
                handlebackButton={handlebackButton}
                handleshippingAddress={handleshippingAddress}
                shippingAddressData={shippingAddressData}
                setShippingAddressData={setShippingAddressData}
                handleMyLocation={handlePermission}
                loading={loading}
                shippingAddressValidationSchema={shippingAddressValidationSchema}
            />
        </View>
    );
};
export default AddNewAddress;