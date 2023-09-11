import React from "react";
import { FlatList, GestureResponderEvent, Image, ListRenderItem, ScrollView, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";
import { BANK_ICON, BILLING_ADDRESS_ICON, DEFAULT_CARD_ICON, HAT1_IMAGE, IDENTIFY_ICON, LINE_IMAGE, NEW_LISTING_ICON, PAYMENT_BG_IMAGE, PAYMENT_SUCCESS, RIGHT_ARROW_PAYMENTS, SEE_ALL_ARROW } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";
import { colors } from "../../../../theme/colors";
import Button from "../../../../components/Button";
import strings from "../../../../components/locales";

interface PaymentInterface {
  handleBankDetails: ((event: GestureResponderEvent) => void) | undefined;
  handleDefaultCard: ((event: GestureResponderEvent) => void) | undefined;
  handleBankAddress: ((event: GestureResponderEvent) => void) | undefined;
  handleRecentSales: ListRenderItem<number> | null | undefined;
  handlePayouts: ListRenderItem<number> | null | undefined;
  handleNewListing: ((event: GestureResponderEvent) => void) | undefined;
}
const PaymentView = (props: PaymentInterface) => {
  return (
    <View style={styles.mainContainer}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }} >
        <View style={styles.firstContainPayment}>
          <Image resizeMode="contain" style={styles.skullyBlanceCard} source={PAYMENT_BG_IMAGE} />
          <View style={styles.cardBalanceView}>
            <Text style={styles.skullyBalanceText}>Your <Text style={styles.skullyTextMainStyle}>Skully</Text> Balance</Text>
            <Text style={{ marginVertical: verticalScale(8), fontFamily: fonts.heavy, color: colors.commonWhiteColor, fontSize: verticalScale(25) }}>$400.00</Text>
            <Image style={[styles.borderStyles, { tintColor: colors.commonWhiteColor, width: '65%', height: 1.4 }]} source={LINE_IMAGE} />
            <Text style={styles.balanceMainText}><Text style={styles.skullyTextMainStyle}>$200.00</Text> available</Text>
          </View>
        </View>
        <View style={styles.secondContainPayment}>
          <View>
            <Text style={styles.toDoStyleText}>To-do:</Text>
            <Button
              buttonText={strings.createNewListing}
              buttonType={'tertiary'}
              leftBtnImage={true}
              leftIconImage={BANK_ICON}
              style={styles.createNewButtonStyle}
            />
            <Button
              buttonText={strings.verifyIdentifyLabel}
              buttonType={'tertiary'}
              leftBtnImage={true}
              leftIconImage={IDENTIFY_ICON}
              buttonLabelStyle={{ color: colors.primaryRedColor }}
              style={styles.verifyButtonStyle}
            />
            <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
            <View style={styles.payoutesContainer}>
              <Text style={styles.payoutsTextStyle}>Payouts</Text>
              <View style={styles.seeAllTextView}>
                <Text style={styles.seeAllMainTextStyle} >See All</Text>
                <Image style={styles.mainSeeAllImage} source={SEE_ALL_ARROW} />
              </View>
            </View>
            <FlatList
              data={[1, 2, 3]}
              renderItem={props.handlePayouts}
              contentContainerStyle={{ marginTop: verticalScale(10) }}
            />
            <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
            <View style={styles.payoutesContainer}>
              <Text style={styles.payoutsTextStyle}>Recent Sales</Text>
              <View style={styles.seeAllTextView}>
                <Text style={styles.seeAllMainTextStyle} >See All</Text>
                <Image style={styles.mainSeeAllImage} source={SEE_ALL_ARROW} />
              </View>
            </View>
            <FlatList
              data={[1, 2]}
              renderItem={props.handleRecentSales}
              contentContainerStyle={{ marginTop: verticalScale(10) }}
            />
            <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
            <Text style={styles.payoutsTextStyle}>Payment Setting</Text>
            <View style={styles.mainPaymentSettingContainer}>
              <TouchableOpacity onPress={props.handleBankDetails} style={styles.bankAccountContainer}>
                <View style={styles.bankAccountImageContain}>
                  <Image style={[styles.bankAccountimageStyle, { tintColor: colors.bankIconColor }]} source={BANK_ICON} />
                  <Text style={styles.bankAccountTextStyle}>{strings.bankAccountLabel}</Text>
                </View>
                <View style={styles.rightArrowContainer}>
                  <Image style={styles.rightIconStyle} source={RIGHT_ARROW_PAYMENTS} />
                </View>
              </TouchableOpacity>
              <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
              <TouchableOpacity onPress={props.handleDefaultCard} style={styles.bankAccountContainer}>
                <View style={styles.bankAccountImageContain}>
                  <Image style={styles.bankAccountimageStyle} source={DEFAULT_CARD_ICON} />
                  <Text style={styles.bankAccountTextStyle}>{strings.defaultCardLabel}</Text>
                </View>
                <View style={styles.rightArrowContainer}>
                  <Image style={styles.rightIconStyle} source={RIGHT_ARROW_PAYMENTS} />
                </View>
              </TouchableOpacity>
              <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
              <TouchableOpacity onPress={props.handleBankAddress} style={styles.bankAccountContainer}>
                <View style={styles.bankAccountImageContain}>
                  <Image style={styles.bankAccountimageStyle} source={BILLING_ADDRESS_ICON} />
                  <Text style={styles.bankAccountTextStyle}>{strings.billingAddressLabel}</Text>
                </View>
                <View style={styles.rightArrowContainer}>
                  <Image style={styles.rightIconStyle} source={RIGHT_ARROW_PAYMENTS} />
                </View>
              </TouchableOpacity>
            </View>
            <View style={{ marginVertical: verticalScale(15) }}>
              <Button
                buttonText={strings.createListing}
                buttonType={'primary'}
                leftBtnImage={true}
                leftIconStyle={{ top: verticalScale(1) }}
                leftIconImage={NEW_LISTING_ICON}
                onPress={props.handleNewListing}
                style={{ width: '85%', alignSelf: 'center', paddingVertical: verticalScale(12) }}
              />
            </View>
          </View>
        </View>
      </ScrollView>

    </View>

  );
};

export default PaymentView;
