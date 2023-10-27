import React, { useState } from "react";
import { Alert, Image, Text, View } from "react-native";
import { PAYMENT_SUCCESS, SEE_ALL_ARROW } from "../../../theme/constantImages";
import PaymentHistoryList from "./components/paymenthistory";
import { colors } from "../../../theme/colors";
import styles from "./components/styles";
import { useNavigation } from "@react-navigation/native";

const PaymentHistoryListView = () => {
  const [paymentHistoryData, setPaymentHistoryData] = useState([1, 2, 3, 4])
const navigation:any = useNavigation();
  function handleHistoryBack() {
    navigation.navigate("Profile")
  }
  function handlePaymentHistory() {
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
                <Text style={styles.paymentSuccessText}>$200.00</Text>
                <Image style={[styles.mainSeeAllImage, { tintColor: colors.blackCommonColor }]} source={SEE_ALL_ARROW} />
              </View>
            </View>
            <View style={styles.seeAllTextView}>
              <Text style={styles.dateGreyTextStyle}>22/08/2023</Text>
              <Text style={styles.dateGreyTextStyle}> • </Text>
              <Text style={styles.dateGreyTextStyle}>Urban Shop</Text>
            </View>
            <Text style={styles.cardLastDigitNumberStyle}>XXXX-3456</Text>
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
