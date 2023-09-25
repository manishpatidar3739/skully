import React, { useState } from 'react';
import { Button, LayoutAnimation, Platform, StyleSheet, Text, UIManager, View } from 'react-native';
import { colors } from '../../theme/colors';
import { verticalScale } from '../../utils/scale';
import { fonts } from '../../theme/Fonts';
import { DimensionsScale } from '../../theme/Dimensions';

if (Platform.OS === 'android') {
    if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
}

const status = [{ title: 'Ordered & Approved' }, { title: 'Packed' }, { title: 'Shipped' }, { title: 'Delivery' }];
const activeColor = colors.greenLabelColor;

export default function TrackingStatus() {
    const [activeIndex, setActive] = useState(0-1);

    const setActiveIndex = (val: any) => {
        LayoutAnimation.easeInEaseOut();
        setActive(val);
    }

    const marginTop = (((100 / (status.length - 1)) * activeIndex) - 100) + '%';

    return (
        <View style={styles.container}>
            <View style={styles.statusContainer}>
                <View style={styles.line}>
                    <View style={[styles.activeLine, { marginTop }]} />
                </View>
                {status.map((status, index) => (
                    <>
                        <View style={{ flexDirection: 'row' }}>
                            <View style={[styles.dot, { left: verticalScale(50) }]} key={index}>
                                <View
                                    style={[
                                        index <= activeIndex ? { width: '100%', height: '100%' } : { width: '65%', height: '65%' },
                                        { backgroundColor: index <= activeIndex ? colors.greenLabelColor : colors.primaryThemeGradient, borderRadius: 20 },
                                    ]} />
                            </View>
                            <View style={{ left: verticalScale(60), width: '29%' }}>
                                <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(14),width: DimensionsScale.width/0.1, color: colors.blackCommonColor }}>{status.title}</Text>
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
        marginTop: verticalScale(20)
    },
    statusContainer: {
        flexDirection: 'column', // Change to 'column'
        alignItems: 'center',
        width: '100%',
        height: 300, // Increase the height as needed
        justifyContent: 'space-between',
    },
    dot: {
        height: 20,
        width: 20,
        borderRadius: 10,
        backgroundColor: colors.greenLabelColor,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row'
    },
    line: {
        width: 4, // Change width to the desired value
        height: '100%', // Change height to 100%
        backgroundColor: colors.secondaryGreyColor,
        position: 'absolute',
        borderRadius: 5,
        overflow: 'hidden'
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
