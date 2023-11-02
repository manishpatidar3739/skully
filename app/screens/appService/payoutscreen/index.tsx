
import React, { useState } from "react";
import { Image, Text, View } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import PayoutScreen from "./components/payoutscreen";
import { PAYMENT_SUCCESS } from "../../../theme/constantImages";
import styles from "./components/styles";
import moment from "moment";

const PayoutScreenView = () => {
  const navigation: any = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const [payoutData, setPayoutData] = useState([1,2,3,4,5,6,7,8]);

  function handlebackButton() {
    navigation.goBack(null);
  };

  function handlePayouthistory({item,index}:any) {
    return (
      <View style={styles.payoutsItemStyle}>
      <View style={styles.mainPayoutsCardStyle}>
        <Image style={styles.paymentSuccessStyle} source={PAYMENT_SUCCESS} />
        <View style={styles.payoutsMainView}>
          <View style={styles.payoutsViewSuccessContain}>
            <View style={{ flex: 4 }}>
              <Text style={styles.paymentSuccessText}>Withdraw Successfully</Text>
            </View>
            <View style={styles.mainSeeAllPayoutsView}>
              <Text style={styles.paymentSuccessText}>{'$ 200.00'}</Text>
              {/* <Image style={[styles.mainSeeAllImage, { tintColor: colors.blackCommonColor }]} source={SEE_ALL_ARROW} /> */}
            </View>
          </View>
          <View style={styles.seeAllTextView}>
            <Text style={styles.dateGreyTextStyle}>{moment(item?.sold_at).format('MM/DD/YYYY')}</Text>
            {/* <Text style={styles.dateGreyTextStyle}> • </Text>
            <Text style={styles.dateGreyTextStyle}>Urban Shop</Text> */}
          </View>
          <Text style={styles.cardLastDigitNumberStyle}>XXXX-{'4554'}</Text>
        </View>
      </View>
    </View>
    )
  };


  function handleBankDetails() {
    navigation.navigate("BankAccountList",{ navType: "isPayout" })
  };


  return (
    <View style={{ flex: 1 }}>
      <PayoutScreen
        handlebackButton={handlebackButton}
        handleBankDetails={handleBankDetails}
        payoutData={payoutData}
        handlePayouthistory={handlePayouthistory}
        isLoading={isLoading}
      />
    </View>
  );
};
export default PayoutScreenView;