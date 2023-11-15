
import React, { useContext, useEffect, useState } from "react";
import { Image, Platform, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import BankAccountListView from "./components/bankaccountlist";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import styles from "./components/styles";
import { BANL_CARD_IMAGE, CHECK_IMAGE, MENU_DOT_CARD, UN_CHECKED_BOX, UN_CHECK_IMAGE } from "../../../theme/constantImages";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { verticalScale } from "../../../utils/scale";

const BankAccountListScreen = (props:any) => {
  const params = props?.route?.params;
  const [selectedIndex, setSelectedIndex] = useState(false);
  const [menuModal, setMenuModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [bankList, setBankList] = useState([1, 2, 3]);
  const navigation: any = useNavigation();
  const isFocused = useIsFocused();
  const { userData }: any = useContext(UserContext);


  function handlebackButton() {
    navigation.goBack(null);
  };

  useEffect(() => {
    handleList()
  }, [isFocused]);

  async function handleList() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.BANK_LIST_CREATE, null, header);
        if (res.status == 200) {
          setIsLoading(false)
          setBankList(res?.data?.data)
        }
      } catch (error: any) {
        setIsLoading(false)
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

  function handleBankItemModal(index: any) {
    setSelectedIndex(index);
    setMenuModal(true);
  };

  async function handleDefaultBank(item: any, index: any) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      let data;
      if (params?.navType == "isPurchase") {
        data = {
          "bank_card": {
            "default_for_purchase": item?.attributes?.default_for_purchase ? false : true
          }
        };
      } else {
        data = {
          "bank_card": {
            "default_for_sell": item?.attributes?.default_for_sell ? false : true
          }
        };
      }
      try {
        let res = await apiCall('PUT', apiEndPoints.BANK_LIST_CREATE + '/' + item?.id, data, header);
        if (res?.data?.success === true) {
          handleList()
        } else {
          showCustomAlertMessage('Error', res?.data.errors[0], 'danger');
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };
  function maskAccountNumber(accountNumber: any) {
    // Check if the input account number is valid
    if (typeof accountNumber !== 'string') {
      return 'Invalid Account Number';
    }
    // Define how many digits to keep from the start and end
    const prefixLength = 2; // Number of digits to keep at the beginning
    const suffixLength = 2; // Number of digits to keep at the end
    // Check if the account number has at least (prefixLength + suffixLength) digits
    if (accountNumber.length < prefixLength + suffixLength) {
      return 'Account Number is too short';
    }
    // Generate the masked account number
    const prefix = accountNumber.slice(0, prefixLength);
    const suffix = accountNumber.slice(-suffixLength);
    const maskedDigits = 'X'.repeat(accountNumber.length - prefixLength - suffixLength);
    return prefix + maskedDigits + suffix;
  };

  function handleBankItem({ item, index }: any) {
    return (
      <View style={styles.listMainContainer}>
        <TouchableOpacity style={{ flex: 1, flexDirection: 'row' }} onPress={() => handleDefaultBank(item, index)}>
          <View style={{ flex: 0.8, alignItems: 'center' }}>
            <TouchableOpacity>
            <Image style={{ height: verticalScale(25), width: verticalScale(25), right: 5,top:5 }} source={params?.navType == "isPurchase" ? item?.attributes?.default_for_purchase ? CHECK_IMAGE : UN_CHECKED_BOX : item?.attributes?.default_for_sell ? CHECK_IMAGE : UN_CHECKED_BOX} />
              {/* <Image style={{ height: verticalScale(25), width: verticalScale(25), right: 5, top: 5 }} source={item?.attributes?.default_for_sell ? CHECK_IMAGE : UN_CHECKED_BOX} /> */}
            </TouchableOpacity>
          </View>
          <View style={{ flex: 5.2 }}>
            <Text style={[styles.nameTextStyle, { textTransform: 'capitalize' }]}>{item?.attributes?.bank_name}</Text>
            <Text style={styles.dateGreyTextStyle}>A/C - {maskAccountNumber(item?.attributes?.account_number)}</Text>
            <Text style={[styles.dateGreyTextStyle, { textTransform: 'capitalize' }]}>{item?.attributes?.account_type} Account</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.bankMenuIconView}>
          {menuModal && selectedIndex === index && <View style={styles.mainMenuModalView}>
            <TouchableOpacity onPress={() => handleDeleteBankDetails(item)} style={styles.menuOptionItem}>
              <Text style={styles.menuOptionText}>Delete Bank</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleEditBankDetails(item)} style={styles.menuOptionItem}>
              <Text style={styles.menuOptionText}>Edit Bank</Text>
            </TouchableOpacity>

          </View>
          }
          <TouchableOpacity onPress={() => handleBankItemModal(index)}>
            <Image style={styles.menuIconStyle} source={MENU_DOT_CARD} />
          </TouchableOpacity>
        </View>
      </View>
    )
  };

  async function handleDeleteBankDetails(item: any) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('DELETE', apiEndPoints.BANK_LIST_CREATE + '/' + item?.id, null, header);
        if (res.status == 200) {
          setMenuModal(false)
          handleList()
          showCustomAlertMessage('Success', 'Bank Details Deleted Successfully', 'success');
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleEditBankDetails(item: any) {
    setMenuModal(false);
    navigation.navigate("AddBankAccountScreen", { data: item, navType: 'isEditBank' })
  };

  function handleBankAccount() {
    setMenuModal(false);
    navigation.navigate("AddBankAccountScreen")
  }
  return (
    <View style={{ flex: 1 }}>
      <BankAccountListView
        handlebackButton={handlebackButton}
        handleBankItem={handleBankItem}
        setMenuModal={setMenuModal}
        isLoading={isLoading}
        params={params}
        bankList={bankList}
        handleBankAccount={handleBankAccount}
      />
    </View>
  );
};
export default BankAccountListScreen;