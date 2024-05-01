
import React, { useContext, useEffect, useState } from "react";
import { Image, Text, View } from 'react-native';
import { useIsFocused, useNavigation } from "@react-navigation/native";
import PayoutScreen from "./components/payoutscreen";
import { PAYMENT_SUCCESS, PENDING_STATUS } from "../../../theme/constantImages";
import styles from "./components/styles";
import moment from "moment";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import AnimatedLottieView from "lottie-react-native";
import { BUTTON_LOADER, WALLET_LOADER } from "../../../theme/lottiejson";
import Modal from "react-native-modal";
import { DimensionsScale } from "../../../theme/Dimensions";
import { Keyboard } from "react-native";

const PayoutScreenView = () => {
  const navigation: any = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const [isWalletLoading, setIsWalletLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [withdrawalAmt, setWithdrawalAmt] = useState('');
  const [payoutData, setPayoutData] = useState([]);

  const [withdrableAmount, setWithdrableAmount] = useState('');
  const [walletAmount, setWalletAmount] = useState('');

  function handlebackButton() {
    navigation.goBack(null);
  };
  function handleChangeWithdraw(e: any) {
    setWithdrawalAmt(e)
  };
  function onRefresh(e: any) {
    setRefreshing(true);
    handleList(1);
  };

  function handlePayouthistory({ item, index }: any) {
    return (
      <View style={styles.payoutsItemStyle}>
        <View style={styles.mainPayoutsCardStyle}>
          <Image style={styles.paymentSuccessStyle} source={item?.attributes?.status == 'paid' ? PAYMENT_SUCCESS : PENDING_STATUS} />
          <View style={styles.payoutsMainView}>
            <View style={styles.payoutsViewSuccessContain}>
              <View style={{ flex: 4 }}>
                <Text style={styles.paymentSuccessText}>{item?.attributes?.status == 'paid' ? 'Withdraw Successfully' : 'Withdraw Pending'}</Text>
              </View>
              <View style={styles.mainSeeAllPayoutsView}>
                <Text style={styles.paymentSuccessText}>{item?.attributes?.amount}</Text>
                {/* <Image style={[styles.mainSeeAllImage, { tintColor: colors.blackCommonColor }]} source={SEE_ALL_ARROW} /> */}
              </View>
            </View>
            <View style={styles.seeAllTextView}>
              <Text style={styles.dateGreyTextStyle}>{moment(item?.attributes?.created_at).format('MM/DD/YYYY')}</Text>
              {/* <Text style={styles.dateGreyTextStyle}> • </Text>
            <Text style={styles.dateGreyTextStyle}>Urban Shop</Text> */}
            </View>
            {/* <Text style={styles.cardLastDigitNumberStyle}>XXXX-{'4554'}</Text> */}
          </View>
        </View>
      </View>
    )
  };
  const { userData }: any = useContext(UserContext);
const isFocused = useIsFocused()
  function handleBankDetails() {
    navigation.navigate("BankAccountList", { navType: "isPayout" })
  };

  useEffect(() => {
    handleList(0)
  }, [userData, isFocused]);

  function convertToCurrencyFormat(originalValue: any) {
    const floatValue = parseFloat(originalValue.replace('$ ', ''));
    const roundedValue = floatValue.toFixed(2);
    const convertedValue = `$ ${roundedValue}`;
    return convertedValue;
  }

  async function handleList(isRefresh:any) {
    isRefresh == 0 && setIsLoading(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.WITHDRAWL_REQUEST_LIST, null, header);
        const paymentres = await apiCall('GET', apiEndPoints.PAYMENT_DATASOURCE, null, header);
        console.log("PAYMENT_DATASOURCE ~ paymentres:", paymentres)
        if (res.status == 200) {
          setIsLoading(false);
          Keyboard.dismiss();
          setRefreshing(false);
          setPayoutData(res?.data?.data)
        }
        if (paymentres.status == 200) {
          setIsLoading(false);
          setRefreshing(false);
          const convertedWalletValue: any = convertToCurrencyFormat(paymentres?.data?.wallet_balance);
          const convertedWithdrawableValue: any = convertToCurrencyFormat(paymentres?.data?.withdrawable_wallet_balance);
          setWalletAmount(convertedWalletValue)
          setWithdrableAmount(convertedWithdrawableValue)
        }
      } catch (error: any) {
        setIsLoading(false);
        setRefreshing(false);
      }
    } catch (error: any) {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  async function handleWithdrawAmount() {
    Keyboard.dismiss();
    setIsWalletLoading(true);

    setTimeout(() => {
      setIsWalletLoading(false)
    }, 4000);

    try {
      const header = {
        "Content-Type": "multipart/form-data",
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      const stringshippingPriceValue = withdrawalAmt; // Replace this with your string value
      const floatShippingValue = parseFloat(stringshippingPriceValue);
      const roundedShippingValue = floatShippingValue.toFixed(2);
      const data = {
        "withdrawl_request": { "amount": roundedShippingValue }
      }
      try {
        const res = await apiCall('POST', apiEndPoints.WITHDRAWL_REQUEST, data, header);
        console.log("WITHDRAWL_REQUEST handleWithdrawAmount ~ res:", res)
        if (res?.data?.success == true) {
          setWithdrawalAmt('');
          handleList(0);
          Keyboard.dismiss();
          showCustomAlertMessage('Success', 'Withdrawal amount successfully', 'success')
        } else {
          setWithdrawalAmt('');
          setTimeout(() => {
          showCustomAlertMessage('Error', res?.data?.errors[0], 'danger');
          }, 4500);
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error?.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };


  return (
    <View style={{ flex: 1 }}>
      <PayoutScreen
        handlebackButton={handlebackButton}
        handleBankDetails={handleBankDetails}
        handleWithdrawAmount={handleWithdrawAmount}
        payoutData={payoutData}
        handlePayouthistory={handlePayouthistory}
        isLoading={isLoading}
        withdrawalAmt={withdrawalAmt}
        onRefresh={onRefresh}
        refreshing={refreshing}
        withdrableAmount={withdrableAmount}
        walletAmount={walletAmount}
        handleChangeWithdraw={handleChangeWithdraw}
      />
      {isLoading && <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)', flex: 1, position: 'absolute', zIndex: 9999, bottom: 0, top: 0, left: 0, right: 0, alignItems: 'center', justifyContent: 'center' }}>
        <AnimatedLottieView
          style={{ width: 50, height: 50 }}
          source={BUTTON_LOADER} autoPlay loop />
      </View>}
     

      <Modal
        isVisible={isWalletLoading}
        animationInTiming={500}
        animationOutTiming={1000}
        backdropTransitionInTiming={500}
        backdropTransitionOutTiming={1000}
        onBackdropPress={() => setIsWalletLoading(!isWalletLoading)}
        onBackButtonPress={() => setIsWalletLoading(!isWalletLoading)}
        style={{
          margin: 0,
        }}
        avoidKeyboard={false}
      >
        <View style={[styles.modalContainer]}>
          <View style={{ flex: 1, width: '100%' }}>
            <View style={{ flex: 6, alignItems: 'center', justifyContent: 'center' }}>
              <AnimatedLottieView
                source={WALLET_LOADER}
                autoPlay
                duration={4000}
                loop={true}
                style={{
                  height: DimensionsScale.height / 3.8,
                  width: DimensionsScale.width / 3.8,
                }}
              />
            </View>
          </View>
        </View>
      </Modal>



    </View>
  );
};
export default PayoutScreenView;