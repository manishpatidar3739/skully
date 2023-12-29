import React, { useEffect, useState } from 'react';
import { Alert, Button, LayoutAnimation, Platform, StyleSheet, Text, TouchableOpacity, UIManager, View } from 'react-native';
import { colors } from '../../theme/colors';
import { verticalScale } from '../../utils/scale';
import { fonts } from '../../theme/Fonts';
import { DimensionsScale } from '../../theme/Dimensions';
import Clipboard from '@react-native-clipboard/clipboard';
import { showCustomAlertMessage } from '../showAlertMessage';

if (Platform.OS === 'android') {
    if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
}
const status = [{ title: 'Ordered & Approved' }, { title: 'Shipped' }];
const activeColor = colors.greenLabelColor;

export default function TrackingStatus(props: any) {
    const ordertrackstatus = props?.orderstatus == 'ordered' ? 0 : 1;
    // const [activeIndex, setActive] = useState(ordertrackstatus);

    useEffect(() => {
    }, [props])

    const handleCopyText = async (data: any) => {
        const textToCopy = data;
        try {
            await Clipboard.setString(textToCopy);
            showCustomAlertMessage('Success', "Copied to Clipboard", 'success');
        } catch (error) {
            showCustomAlertMessage('Error', `Error copying text to clipboard: ${error} `, 'danger');
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.statusContainer}>
                <View style={[styles.line, { height: props?.hatArray?.length > 0 && props?.hatArray[0]?.attributes?.shipping_provider_name ? '70%' : '90%' }]}>
                    <View style={[styles.activeLine, {}]} />
                </View>
                {status.map((status, index) => (
                    <>
                        <View style={{ flexDirection: 'row' }}>
                            <View style={[styles.dot, { left: DimensionsScale.width * 0.05 }]} key={index}>
                                <View
                                    style={[
                                        index <= ordertrackstatus ? { width: '100%', height: '100%' } : { width: '65%', height: '65%' },
                                        { backgroundColor: index <= ordertrackstatus ? colors.greenLabelColor : colors.primaryThemeGradient, borderRadius: 20 },
                                    ]} />
                            </View>
                            <View style={{ left: verticalScale(30), width: '32%' }}>
                                {status.title == 'Shipped' ?
                                    <>
                                        <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(14), width: DimensionsScale.width / 0.1, color: colors.blackCommonColor }}>{'Shipped'}</Text>
                                        {props?.hatArray?.length > 0 && props?.hatArray[0]?.attributes?.shipping_provider_name ?
                                            <><Text style={{
                                                fontSize: verticalScale(11),
                                                color: colors.blackCommonColor,
                                                textTransform: 'capitalize',
                                                paddingVertical: 2,
                                                fontFamily: fonts.light
                                            }}>Shipping Provider:<Text style={{ fontFamily: fonts.heavy }}> {props?.hatArray?.length > 0 && props?.hatArray[0]?.attributes?.shipping_provider_name}</Text></Text>
                                                <TouchableOpacity onPress={() => handleCopyText(props?.hatArray[0]?.attributes?.tracking_number)}>
                                                    <Text style={{
                                                        fontSize: verticalScale(11),
                                                        color: colors.blackCommonColor,
                                                        textTransform: 'capitalize',
                                                        fontFamily: fonts.light
                                                    }}>Tracking#:<Text style={{ fontFamily: fonts.heavy }}> {props?.hatArray?.length > 0 && props?.hatArray[0]?.attributes?.tracking_number}</Text></Text>
                                                </TouchableOpacity>
                                            </> : null
                                        }
                                    </>
                                    :
                                    <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(14), width: DimensionsScale.width / 0.1, color: colors.blackCommonColor }}>{'Ordered & Approved'}</Text>
                                }
                                {/* <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(14), width: DimensionsScale.width / 0.1, color: colors.darkGreyColor }}>23 Nov, 23</Text> */}
                            </View>
                        </View>

                    </>

                ))}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1, // Increase the height by setting flex to 1
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: verticalScale(30)
    },
    statusContainer: {
        flexDirection: 'column', // Change to 'column'
        alignItems: 'center',
        width: '100%',
        height: 120, // Increase the height as needed
        justifyContent: 'space-between',
    },
    dot: {
        height: verticalScale(20),
        width: verticalScale(20),
        borderRadius: 10,
        backgroundColor: colors.greenLabelColor,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    line: {
        width: 4, // Change width to the desired value
        height: '70%', // Change height to 100%
        backgroundColor: colors.secondaryGreyColor,
        position: 'absolute',
        borderRadius: 5,
        overflow: 'hidden',
        left: verticalScale(28)
    },
    activeLine: {
        width: '100%', // Change width to 100%
        height: '100%', // Change height to 100%
        backgroundColor: activeColor,
        borderRadius: 5
    },
    btns: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginTop: 20,
    },
    labelContainer: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    label: {
        fontSize: verticalScale(14),
        color: colors.blackCommonColor,
        fontFamily: fonts.heavy,
    },
    prop: {
        marginBottom: 20,
        width: 100,
        textAlign: 'center'
    }
})
