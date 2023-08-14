import React, { useState, useEffect, useContext } from "react";
import { StatusBar, View } from "react-native";
import SettingView from "./components/settingscreen";
import { colors } from "../../../theme/colors";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserContext } from "../../../utils/UserContext";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { useAuth } from "../../../contexts/Auth";

const Setting = (props: any) => {
  const auth = useAuth();
  const [loading, setLoading] = useState(false);
  const { userData, setUserData, productData, setProductData }: any = useContext(UserContext);

  
  async function handleLogout(params: any) {
    setLoading(true);
    setTimeout(async() => {
      setLoading(false)
      auth.signOut()
      await setUserData([]);
      await setProductData([]);
      await AsyncStorage.removeItem('userData');
      await AsyncStorage.removeItem('userToken');
      showCustomAlertMessage('Success !!', 'Logout successfully', 'success')
    }, 3000);
   
  };
  return (
    <View style={{ flex: 1, backgroundColor:colors.commonWhiteColor }}>
      <SettingView 
      handleLogout={handleLogout}
      loading={loading}
       />
    </View>
  );
};
export default Setting;
