import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { colors } from '../../theme/colors';
import { verticalScale } from '../../utils/scale';
import { fonts } from '../../theme/Fonts';
import Modal from "react-native-modal";
import { QUANTITY_DROPDOWN_ICON } from '../../theme/constantImages';

function QuantityDropdown(props: any) {
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedQuantity, setSelectedQuantity] = useState(1);
   
    const handleQuantityChange = (quantity: any) => {
        props.handleQuantityCount(quantity);
        setSelectedQuantity(quantity);
        setModalVisible(false); // Close the modal after selection
    };
    const quantityOptions = [1, 2, 3, 4, 5]; // You can customize the options

    return (
        <View>
            <TouchableOpacity style={{ flexDirection: 'row' }} onPress={() => setModalVisible(true)}>
                <View style={styles.dropdownMainStyle}>
                    <Text style={styles.qtyTextStyle}>Qty: {selectedQuantity}</Text>
                    <Image style={styles.dropDownArrow} source={QUANTITY_DROPDOWN_ICON} />
                </View>

            </TouchableOpacity>
            <Modal isVisible={modalVisible} >
                <View style={styles.modalContainer}>
                    <View style={styles.modalItemContain}>
                        {quantityOptions.map((quantity) => (
                            <TouchableOpacity
                                key={quantity}
                                style={styles.itemStyle}
                                onPress={() => handleQuantityChange(quantity)}
                            >
                                <Text style={styles.modalItem}>{quantity}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    modalContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1
    },
    modalItem: {
        fontSize: verticalScale(15),
        fontFamily:fonts.light,
        paddingVertical: 10,
    },
    dropdownMainStyle: {
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: '#CDCDCD',
        borderRadius: verticalScale(4),
        paddingHorizontal: verticalScale(5),
        height: verticalScale(20),
        flexDirection: 'row'
    },
    qtyTextStyle: {
        fontFamily: fonts.light,
        fontSize: verticalScale(11)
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
    }
});

export default QuantityDropdown;
