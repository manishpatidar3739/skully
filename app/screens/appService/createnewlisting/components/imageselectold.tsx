import React, { Component, PureComponent, useState } from 'react';
import { Alert, Dimensions, FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import styles from './styles';
import Button from '../../../../components/Button';
import strings from '../../../../components/locales';
import { verticalScale } from '../../../../utils/scale';
import { CLOSE_ICON } from '../../../../theme/constantImages';
import { colors } from '../../../../theme/colors';
import { fonts } from '../../../../theme/Fonts';
import LinearGradient from 'react-native-linear-gradient';
const { width } = Dimensions.get('screen');
let data: number[] = [];
for (let i = 0; i < 21; i += 1) data.push(i)

const ImageGridView = (props: any) => {
    const [selected, setSelected] = useState<any>([]);
    const [active, setActive] = useState<any>(null);
    const [selectingActive, setSelectingActive] = useState<any>(false);

    const onSelect = (item: any) => {
        let index = selected.indexOf(item);
        let newList = [...selected];
        if (index > -1) {
            newList.splice(index, 1)
        } else {
            newList.push(item);
        }
        setSelected(newList);
        setActive(item);
        setSelectingActive(newList.length > 0);
    }
    const onLongPress = (item: any) => {
        setSelected([item]);
        setActive(item);
        setSelectingActive(true);
    }
    return (
        <View style={styles.mainContainer}>

            <View style={styles.imageHeaderContainer}>
                <View>
                    <Text style={{
                        fontSize: verticalScale(19),
                        color: colors.blackCommonColor,
                        fontFamily: fonts.heavy
                    }}>Image</Text>
                    <Text style={{
                        fontSize: verticalScale(14),
                        color: colors.blackCommonColor,
                        fontFamily: fonts.light
                    }}>Select up to 4 image</Text>
                </View>
                <TouchableOpacity onPress={props.handleBack}>
                    <Image style={{ width: verticalScale(20), height: verticalScale(20) }} source={CLOSE_ICON} />
                </TouchableOpacity>
            </View>
            <View style={styles.imageSecondContainer}>
                {/* <ScrollView contentContainerStyle={styles.scrollView}>
                    {props.photosList.map((item: any) => {
                        return (
                            <TouchableOpacity
                                onPress={() => selectingActive ? onSelect(item) : Alert.alert('Long press to select')}
                                onLongPress={() => onLongPress(item)}
                                key={item}
                                activeOpacity={0.8}>
                                <Image source={{ uri: item?.node?.image?.uri }} style={{ width: Dimensions.get('window').width / 3, height: Dimensions.get('window').width / 3 }} />
                                {selected.includes(item) && (
                                    <View style={[styles.innerItem]}>
                                        <View style={styles.tickContainer}>
                                            <View style={{ backgroundColor: colors.commonWhiteColor,alignItems:'center',justifyContent:'center', height: verticalScale(22), width: verticalScale(22), borderRadius: verticalScale(19) }}>
                                                <Text style={{fontFamily:fonts.light,fontSize:verticalScale(14),color:colors.blackCommonColor}}>{selected.length}</Text>
                                                </View>
                                        </View>
                                    </View>
                                )}
                            </TouchableOpacity>
                        )
                    })}
                </ScrollView> */}
            </View>
            <View style={styles.footerContainer}>

                <View style={{ flex: 3.5 }}>
                    <View style={styles.currentIndexView} >
                        <Text style={styles.currentIndexLabel}>{selected.length}/{props.photosList.length}</Text>
                    </View>
                </View>
                <View style={{ flex: 2.5, alignItems: 'flex-end' }}>
                    <Button
                        buttonText={strings.selectLabel}
                        style={styles.buttonStyle}
                    />
                </View>

            </View>
        </View>
    );
};
export default ImageGridView;