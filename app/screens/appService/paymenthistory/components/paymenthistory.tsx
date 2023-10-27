import React from "react";
import { TouchableOpacity, View, KeyboardAvoidingView, Keyboard, Platform, FlatList, ListRenderItem } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";
import { verticalScale } from "../../../../utils/scale";

interface PaymentHistoryListInterface {
  handlePaymentHistory: any
  paymentHistoryData: any
  handleHistoryBack: any
}
const PaymentHistoryList = (props: PaymentHistoryListInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          HeaderText={strings.paymentHistoryLabel}
          leftImg={BACK_ICON}
          isRightHeaderText={true}
          handleBackButton={props.handleHistoryBack}
          isGoBack={false}
        />
      </View>
      <View style={styles.secondContainer}>
        <FlatList
          data={props.paymentHistoryData}
          renderItem={props.handlePaymentHistory}
          contentContainerStyle={{ marginTop: verticalScale(10), width: '100%', paddingHorizontal: verticalScale(20) }}
        />
      </View>

    </View>
  );
};
export default PaymentHistoryList;
