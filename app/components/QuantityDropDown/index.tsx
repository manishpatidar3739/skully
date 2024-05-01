import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, Alert, TouchableWithoutFeedback } from 'react-native';
import { colors } from '../../theme/colors';
import { verticalScale } from '../../utils/scale';
import { fonts } from '../../theme/Fonts';
import Modal from "react-native-modal";
import { QUANTITY_DROPDOWN_ICON } from '../../theme/constantImages';
import { DimensionsScale } from '../../theme/Dimensions';

export default function QuantityDropdown(props: any) {
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedQuantity, setSelectedQuantity] = useState(props?.quantityCount);
    useEffect(() => { }, [selectedQuantity])
    const handleQuantityChange = (quantity: any) => {
        props?.handleQuantityCount(quantity);
        setSelectedQuantity(quantity);
        setModalVisible(false); // Close the modal after selection
    };
    const array = Array.from({ length: props?.availableQty }, (_, i) => i + 1);
    const quantityOptions = array; // You can customize the options

    function handleQuantityValue(params: any) {
        setSelectedQuantity(params)
    };

    return (
        <View >
            <TouchableOpacity style={{ flexDirection: 'row' }} onPress={() => setModalVisible(!modalVisible)}>
                <View style={styles.dropdownMainStyle}>
                    <Text style={styles.qtyTextStyle}>Qty: {selectedQuantity}</Text>
                    <Image style={styles.dropDownArrow} source={QUANTITY_DROPDOWN_ICON} />
                </View>
            </TouchableOpacity>
                        {modalVisible &&  
                        <View style={{ height: 300, alignItems: 'center', justifyContent: 'center',backgroundColor:'green',position:'absolute',width:200,left:0,right:0,bottom:0,zIndex:99999 }}>
                                <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center' }}>
                                    {quantityOptions?.map((quantity) => (
                                        <TouchableOpacity
                                            key={quantity}
                                            style={styles.itemStyle}
                                            onPress={() => handleQuantityChange(quantity)}
                                        >
                                            <Text style={styles.modalItem}>{quantity}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            </View>}
         
            {/* <Modal onBackdropPress={() => setModalVisible(false)} onBackButtonPress={() => Alert.alert("00")} style={{}} isVisible={modalVisible} >
                <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
                    <View style={styles.modalContainer}>
                        <View style={styles.modalItemContain}>
                            <View style={{ height: DimensionsScale.height * 0.3, alignItems: 'center', justifyContent: 'center' }}>
                                <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center' }}>
                                    {quantityOptions?.map((quantity) => (
                                        <TouchableOpacity
                                            key={quantity}
                                            style={styles.itemStyle}
                                            onPress={() => handleQuantityChange(quantity)}
                                        >
                                            <Text style={styles.modalItem}>{quantity}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            </View>
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </Modal > */}
        </View >
    );
}

const styles = StyleSheet.create({
    modalContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        position:'absolute',
        zIndex:9999,
        bottom:20,
        backgroundColor:'red',
        height:400,
        width:50
    },
    cancelButtonText: {
        fontFamily: fonts.light,
        color: colors.blackCommonColor,
        fontSize: verticalScale(15),
    },
    modalItem: {
        fontSize: verticalScale(15),
        fontFamily: fonts.light,
        paddingVertical: 10,
        color: colors.blackCommonColor,
    },
    dropdownMainStyle: {
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.2,
        borderColor: '#CDCDCD',
        borderRadius: verticalScale(4),
        paddingHorizontal: verticalScale(5),
        height: verticalScale(20),
        flexDirection: 'row'
    },
    qtyTextStyle: {
        fontFamily: fonts.light,
        fontSize: verticalScale(11),
        color: colors.blackCommonColor,
    },
    dropDownArrow: {
        width: verticalScale(7),
        height: verticalScale(7),
        left: 3
    },
    itemStyle: {
        width: '100%',
        paddingVertical: 5,
        paddingHorizontal: verticalScale(65),
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalItemContain: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.commonLightGreyColor
    },
    enterQuantityView: {
        width: '100%',
        alignItems: 'flex-start'
    },
    enterQuantityText: {
        fontFamily: fonts.heavy,
        color: colors.blackCommonColor,
        fontSize: verticalScale(15)
    },
    textInputStyle: {
        fontFamily: fonts.light,
        color: colors.blackCommonColor,
        paddingLeft: verticalScale(10),
        width: DimensionsScale.width / 2.5,
        paddingVertical: 10,
        marginBottom: 20,
        borderWidth: 0.5,
        borderRadius: verticalScale(5)
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    cancelButton: {
        width: '43%',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 0.4,
        paddingVertical: 15
    }
});

