
import React from "react";
import { TouchableOpacity, Text, View, Image, FlatList, ImageBackground, TouchableWithoutFeedback, ListRenderItem, GestureResponderEvent, ScrollView } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Header from "../../../../components/Header";
import { ADD_ADDRESS_ICON, BACK_ICON, BANK_CARD_ICON } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import { DimensionsScale } from "../../../../theme/Dimensions";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";


interface CardDetailsInterface {
  isLoading: any;
  params: any;
  setMenuModal(arg0: boolean): void;
  handlebackButton: ((event: GestureResponderEvent) => void) | undefined;
  cardList: readonly any[] | null | undefined;
  handleCardItem: ListRenderItem<any> | null | undefined;
  handleAddCard: ((event: GestureResponderEvent) => void) | undefined;
}
const CardDetails = (props: CardDetailsInterface) => {
  const MyFooter = React.memo(() => {
    return (
      <TouchableOpacity onPress={props.handleAddCard} style={styles.addNewAddressView}>
        <ImageBackground resizeMode="contain" style={styles.imageBackGroundStyle} source={ADD_ADDRESS_ICON} >
          <Image resizeMode="contain" style={styles.addAddressImageStyle} source={BANK_CARD_ICON} />
        </ImageBackground>
        <View>
          <Text style={styles.addNewAddressText}>Add Card Account</Text>
        </View>
      </TouchableOpacity>
    )
  });

  return (
    <TouchableWithoutFeedback onPress={() => props.setMenuModal(false)} style={styles.mainContainer} >
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <Header
            HeaderText={''}
            leftImg={false}
          />
        </View>
        <View style={styles.secondContainer}>
          <View style={styles.backIconContainer}>
            <View style={styles.headerImageView}>
              <TouchableOpacity onPress={props.handlebackButton}>
                <Image style={styles.backIconStyle} source={BACK_ICON} />
              </TouchableOpacity>
            </View>
            <View style={styles.headerTextView}>
              <Text style={styles.headerMainText}>{props?.params?.navType =='isPurchase' ? 'Card Details For Purchase' : 'Card Details For Sells'}</Text>
            </View>
          </View>
          <View style={{ flex: 1, width: '100%' }}>
            {props.isLoading ?
              <FlatList
                data={[{}, {}, {}]}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ alignItems: 'center', justifyContent: 'center' }}
                renderItem={() => {
                  return (
                    <SkeletonPlaceholder backgroundColor={colors.secondaryThemeColor} borderRadius={4}>
                      <View style={{ height: verticalScale(120), marginVertical: 20, marginHorizontal: 20 }} />
                    </SkeletonPlaceholder>
                  )
                }}
              /> :
              <FlatList
                data={props.cardList}
                ListEmptyComponent={() => {
                  return (
                    <View style={{ height: 20, alignItems: 'center' }}>
                      <Text style={{ fontFamily: fonts.heavy, color: colors.commonWhiteColor, fontSize: 18 }}>No card details found</Text>
                    </View>
                  )
                }}
                renderItem={props.handleCardItem}
                contentContainerStyle={{ marginTop: verticalScale(10) }}
              />}
            <View style={{ position: 'absolute', bottom: 80 }}>
              <TouchableOpacity onPress={props.handleAddCard} style={styles.addNewAddressView}>
                <ImageBackground resizeMode="contain" style={styles.imageBackGroundStyle} source={ADD_ADDRESS_ICON} >
                  <Image resizeMode="contain" style={styles.addAddressImageStyle} source={BANK_CARD_ICON} />
                </ImageBackground>
                <View>
                  <Text style={styles.addNewAddressText}>Add Card Account</Text>
                </View>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default CardDetails;
