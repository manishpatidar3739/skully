
import React from "react";
import { TouchableOpacity, Text, View, Image, FlatList, ImageBackground, TouchableWithoutFeedback, ScrollView, GestureResponderEvent, ListRenderItem } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Header from "../../../../components/Header";
import { ADD_ADDRESS_ICON, BACK_ICON, BANK_CARD_ICON } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";
import { colors } from "../../../../theme/colors";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";


interface BankAccountListInterface {
  setMenuModal(arg0: boolean): void;
  handlebackButton: ((event: GestureResponderEvent) => void) | undefined;
  isLoading: any;
  params: any;
  bankList: readonly any[] | null | undefined;
  handleBankItem: ListRenderItem<any> | null | undefined;
  handleBankAccount: ((event: GestureResponderEvent) => void) | undefined;
}
const BankAccountList = (props: BankAccountListInterface) => {
  return (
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
              <Text style={styles.headerMainText}>{props?.params?.navType =='isPayout' ? 'Bank Details For Payout' : props?.params?.navType =='isPurchase' ? 'Bank Details For Purchase' : 'Bank Details For Sells' }</Text>
            </View>
          </View>
          <TouchableWithoutFeedback onPress={() => props.setMenuModal(false)} style={{ flex: 1, width: '100%' }}>
          <View style={{ flex: 1, width: '100%' }}>
            <ScrollView bounces={false} style={{ flex: 1, width: '100%' }} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
              <View onStartShouldSetResponder={() => true} style={{ flex: 1, width: '100%' }}>
                {props.isLoading ?
                  <FlatList
                    data={[{}, {}, {}]}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(_item, index) => `_key${index.toString()}`}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{}}
                    renderItem={() => {
                      return (
                        <SkeletonPlaceholder backgroundColor={colors.secondaryThemeColor} borderRadius={4}>
                          <View style={{ height: verticalScale(120), marginVertical: 20 }} />
                        </SkeletonPlaceholder>
                      )
                    }}
                  /> :
                  <FlatList
                    data={props.bankList}
                    renderItem={props.handleBankItem}
                    contentContainerStyle={{ marginTop: verticalScale(10) }}
                    ListEmptyComponent={() => {
                      return (
                        <View style={{ height: 20, alignItems: 'center' }}>
                          <Text style={{ fontFamily: fonts.heavy, color: colors.commonWhiteColor, fontSize: 18 }}>No bank details found</Text>
                        </View>
                      )
                    }}
                  />}
              </View>
            </ScrollView>
            <View style={{ position: 'absolute', bottom: 80 }}>
              <TouchableOpacity onPress={props.handleBankAccount} style={styles.addNewAddressView}>
                <ImageBackground resizeMode="contain" style={styles.imageBackGroundStyle} source={ADD_ADDRESS_ICON} >
                  <Image resizeMode="contain" style={styles.addAddressImageStyle} source={BANK_CARD_ICON} />
                </ImageBackground>
                <View>
                  <Text style={styles.addNewAddressText}>Add Bank Account</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
          </TouchableWithoutFeedback>

        </View>
      </View>
  );
};

export default BankAccountList;
