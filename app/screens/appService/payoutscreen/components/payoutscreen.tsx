
import React from "react";
import { Keyboard, TouchableOpacity, Text, View, Image, FlatList, ScrollView } from "react-native";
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
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1,paddingHorizontal:verticalScale(20) }}>
          <Text style={{ fontFamily: fonts.heavy, color: colors.blackCommonColor, fontSize: verticalScale(15), textAlign: 'center' }}>Wallet Balance</Text>
          <Text style={{ fontFamily: fonts.heavy, color: colors.greenLabelColor, fontSize: verticalScale(30), textAlign: 'center', paddingVertical: 20, paddingBottom: 0 }}>$ 400.00</Text>
          <RNTextInput
            editable={true}
            placeholder="Enter withdrawn amount"
            keyboardType="number-pad"
            showLeftImage={true}
            autoCapitalize="none"
            maxLength={25}
            notValidWithFormik={true}
            textStylelabel={{ color: colors.commonGreyColor }}
            textInputContainer={{ color: colors.blackCommonColor }}
          />
          <Button buttonText={'Withdraw'} />
          <Image style={[styles.borderStyles, { marginTop: 20 }]} source={LINE_IMAGE} />
          <Text style={{ fontFamily: fonts.heavy, color: colors.blackCommonColor, fontSize: verticalScale(18), paddingTop: 20, paddingBottom: 10 }}>Bank Details:</Text>
          <TouchableOpacity onPress={props.handleBankDetails} style={styles.bankAccountContainer}>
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
          </TouchableOpacity>
          <Image style={[styles.borderStyles, { marginTop: 20 }]} source={LINE_IMAGE} />
          <Text style={{ fontFamily: fonts.heavy, color: colors.blackCommonColor, fontSize: verticalScale(18), paddingTop: 20, paddingBottom: 10 }}>Payout history:</Text>
          <View onStartShouldSetResponder={() => true}>
            <FlatList
              data={props.payoutData?.slice(0, 4)}
              renderItem={props.handlePayouthistory}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ marginTop: verticalScale(10), width: '100%', paddingHorizontal: verticalScale(5) }}
            />
          </View>


        </ScrollView>

      </View>

    </TouchableOpacity >
  );
};

export default PayoutScreen;
