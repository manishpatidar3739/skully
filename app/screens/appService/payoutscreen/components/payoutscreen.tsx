
import React from "react";
import { Keyboard, TouchableOpacity, Text, View, Image, FlatList, ScrollView, RefreshControl } from "react-native";
import styles from "./styles";
import Button from "../../../../components/Button";
import Header from "../../../../components/Header";
import { BACK_ICON, BANK_ICON, LINE_IMAGE, RIGHT_ARROW_PAYMENTS } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { fonts } from "../../../../theme/Fonts";
import { colors } from "../../../../theme/colors";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import strings from "../../../../components/locales";

const PayoutScreen = (props: any) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.signUpContain}
      onPress={() => Keyboard.dismiss()}
    >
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
            <Text style={styles.headerMainText}>{'Payout'}</Text>
          </View>
        </View>
        <View style={{flexDirection:'row',justifyContent:'space-evenly'}}>
        <View>
        <Text style={{ fontFamily: fonts.heavy, color: colors.blackCommonColor, fontSize: verticalScale(15), textAlign: 'center' }}>Wallet Balance</Text>
        <Text style={{ fontFamily: fonts.heavy, color: colors.greenLabelColor, fontSize: verticalScale(28), textAlign: 'center', paddingVertical: 20, paddingBottom: 0 }}>{props?.walletAmount}</Text>
        </View>
        <View>
        <Text style={{ fontFamily: fonts.heavy, color: colors.blackCommonColor, fontSize: verticalScale(15), textAlign: 'center' }}>Withdrawable Balance</Text>
        <Text style={{ fontFamily: fonts.heavy, color: colors.primaryRedColor, fontSize: verticalScale(28), textAlign: 'center', paddingVertical: 20, paddingBottom: 0 }}>{props?.withdrableAmount}</Text>
        </View>
        </View>
        <View style={{paddingHorizontal:verticalScale(20)}}>
        <RNTextInput
            editable={true}
            placeholder="Enter withdrawn amount"
            keyboardType="decimal-pad"
            showLeftImage={true}
            autoCapitalize="none"
            maxLength={25}
            onChangeText={props.handleChangeWithdraw}
            value={props.withdrawalAmt}
            notValidWithFormik={true}
            textStylelabel={{ color: colors.commonGreyColor }}
            textInputContainer={{ color: colors.blackCommonColor }}
          />
          <Button 
           buttonText={'Withdraw'} 
           loading={props.withdrawalAmt ? false : true}
            isButtonDisabled={props.withdrawalAmt ? false : true}
           onPress={props.handleWithdrawAmount} 
           />
        </View>
        
          {/* <Text style={{ fontFamily: fonts.heavy, color: colors.blackCommonColor, fontSize: verticalScale(18), paddingTop: 20, paddingBottom: 10 }}>Bank Details:</Text> */}
          {/* <TouchableOpacity onPress={props.handleBankDetails} style={styles.bankAccountContainer}>
            <View style={styles.bankAccountImageContain}>
              <Image style={[styles.bankAccountimageStyle, { tintColor: colors.bankIconColor }]} source={BANK_ICON} />
              <View>
                <Text style={styles.bankAccountTextStyle}>{strings.bankAccountLabel}</Text>
                {props?.defaultBankLabelData && <Text style={[styles.bankAccountTextStyle, { color: colors.inputLabelColor, fontSize: verticalScale(12), fontFamily: fonts.light, textTransform: 'uppercase' }]}>A/C - {props?.defaultBankLabelData}</Text>}
              </View>
            </View>
            <View style={styles.rightArrowContainer}>
              <Image style={styles.rightIconStyle} source={RIGHT_ARROW_PAYMENTS} />
            </View>
          </TouchableOpacity> */}
          <Image style={[styles.borderStyles, { marginTop: 20 }]} source={LINE_IMAGE} />
          <Text style={{ fontFamily: fonts.heavy, color: colors.blackCommonColor,paddingHorizontal:20, fontSize: verticalScale(18), paddingTop: 20, paddingBottom: 10 }}>Payout history:</Text>
        <ScrollView
        refreshControl={
          <RefreshControl
          refreshing={props.refreshing}
          onRefresh={props.onRefresh} />
        }
        showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1,paddingHorizontal:verticalScale(20) }}>
          <View onStartShouldSetResponder={() => true}>
            <FlatList
              data={props.payoutData}
              renderItem={props.handlePayouthistory}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={() => {
                return (
                  <View style={{ height: verticalScale(110)}}>
                    <Text style={{ fontFamily: fonts.heavy,textAlign:'center', fontSize: verticalScale(16), color: colors.blackCommonColor,marginTop:verticalScale(20) }}>Payout listing not available</Text>
                  </View>
                )
              }}
              contentContainerStyle={{ marginTop: verticalScale(10), width: '100%', paddingHorizontal: verticalScale(5) }}
            />
          </View>

        </ScrollView>

      </View>

    </TouchableOpacity >
  );
};

export default PayoutScreen;
