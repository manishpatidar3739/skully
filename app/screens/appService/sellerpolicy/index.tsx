
import React, { useContext, useEffect, useState } from "react";
import { View } from 'react-native';
import SellerPolicyScreenView from "./components/sellerpolicy";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import apiEndPoints from "../../../utils/apiEndPoints";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { apiCall } from "../../../utils/httpClient";
import { UserContext } from "../../../utils/UserContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SellerPolicyScreen = () => {
  const navigation: any = useNavigation();
  const [loading, setLoading] = useState(false);
  const { userData, setUserData }: any = useContext(UserContext);
  const [sellerPolicy, setSellerPolicy] = useState('');
  console.log("🚀 ~ file: index.tsx:18 ~ SellerPolicyScreen ~ sellerPolicy:", sellerPolicy)
  // const stringWordsLength = e?.replace(/\s/g, '').length;

  function handlebackButton() {
    navigation.goBack(null);
  };

  function handleChangePolicy(e: any) {
    setSellerPolicy(e);
  };
  const isFocused = useIsFocused();

  useEffect(() => {
    if(userData){
      setSellerPolicy(userData?.data?.data?.attributes?.sell_policy)
    }
  }, [isFocused]);


  async function handleSavePolicy() {
    try {
      try {
        const header = {
          'Content-Type': 'application/json',
          'access-token': userData.headers['access-token'],
          'client': userData.headers.client,
          'uid': userData.headers.uid
        }
        let data = {
          "sell_policy": sellerPolicy
        }
        try {
          const res = await apiCall('PUT', apiEndPoints.CREATE_SELLER_POLICY, data, header);
          console.log("CREATE_SELLER_POLICY handleSavePolicy ~ res:", res)
          if (res.status == 200) {
            await AsyncStorage.setItem('userData', JSON.stringify(res));
            await setUserData(res);
            showCustomAlertMessage('Success', 'Seller Policy Updated', 'success')
         };
          setLoading(false);
        } catch (error: any) {
          setLoading(false);
          showCustomAlertMessage('Error', error.errors[0], 'danger');
        }
      } catch (error: any) {
        setLoading(false);
        showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    } catch (error: any) {
      setLoading(false);
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <SellerPolicyScreenView
        handlebackButton={handlebackButton}
        sellerPolicy={sellerPolicy}
        handleSavePolicy={handleSavePolicy}
        handleChangePolicy={handleChangePolicy}
        loading={loading}
      />
    </View>
  );
};
export default SellerPolicyScreen;