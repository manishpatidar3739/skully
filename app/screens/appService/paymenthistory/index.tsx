import React, { useState } from "react";
import { Alert, Image, Text, View } from "react-native";
import { PAYMENT_SUCCESS, SEE_ALL_ARROW } from "../../../theme/constantImages";
import PaymentHistoryList from "./components/paymenthistory";
import { colors } from "../../../theme/colors";
import styles from "./components/styles";
import { useNavigation } from "@react-navigation/native";
import moment from "moment";

const PaymentHistoryListView = (props: any) => {
  const data = props?.route?.params;

  const [paymentHistoryData, setPaymentHistoryData] = useState(data?.data)
  const navigation: any = useNavigation();
  function handleHistoryBack() {
    navigation.goBack(null);
  }
  function handlePaymentHistory({item,index}:any) {
    return (
      <View style={styles.payoutsItemStyle}>
      <View style={styles.mainPayoutsCardStyle}>
        <Image style={styles.paymentSuccessStyle} source={PAYMENT_SUCCESS} />
        <View style={styles.payoutsMainView}>
          <View style={styles.payoutsViewSuccessContain}>
            <View style={{ flex: 4 }}>
              <Text style={styles.paymentSuccessText}>Payment Successful</Text>
            </View>
            <View style={styles.mainSeeAllPayoutsView}>
              <Text style={styles.paymentSuccessText}>{item?.amount}</Text>
              {/* <Image style={[styles.mainSeeAllImage, { tintColor: colors.blackCommonColor }]} source={SEE_ALL_ARROW} /> */}
            </View>
          </View>
          <View style={styles.seeAllTextView}>
            <Text style={styles.dateGreyTextStyle}>{moment(item?.sold_at).format('MM/DD/YYYY')}</Text>
            {/* <Text style={styles.dateGreyTextStyle}> • </Text>
            <Text style={styles.dateGreyTextStyle}>Urban Shop</Text> */}
          </View>
          <Text style={styles.cardLastDigitNumberStyle}>XXXX-{item?.card_detail?.last4}</Text>
        </View>
      </View>
    </View>
    )
  };

  return (
    <View style={{ flex: 1 }}>
      <PaymentHistoryList
        handleHistoryBack={handleHistoryBack}
        handlePaymentHistory={handlePaymentHistory}
        paymentHistoryData={paymentHistoryData}

      />
    </View>
  );
};
export default PaymentHistoryListView;
