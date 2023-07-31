import React, { useState, useEffect, useContext } from "react";
import { StatusBar, View } from "react-native";
import ProfileView from "./components/profile";
import { useAuth } from "../../../contexts/Auth";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { colors } from "../../../theme/colors";

const Profile = (props: any) => {
  const { userData, setUserData, productData, setProductData }: any = useContext(UserContext);
  console.log("🚀 ~ file: index.tsx:10 ~ Profile ~ userData:", userData)

  const auth = useAuth();
  async function handleLogout(params:any) {
    auth.signOut()
    await setUserData([]);
    await setProductData([]);
    await AsyncStorage.removeItem('userData');
    await AsyncStorage.removeItem('userToken');
    showCustomAlertMessage('Success !!','Logout successfully','success')
  }
  return (
    <View style={{ flex: 1, backgroundColor:colors.commonWhiteColor }}>
      <ProfileView 
          handleLogout={handleLogout}
       />
    </View>
  );
};
export default Profile;
