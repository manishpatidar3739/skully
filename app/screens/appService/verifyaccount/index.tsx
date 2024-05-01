import React, { useState } from "react";
import { View } from "react-native";
import EditProfileView from "./components/verifyaccount";
import { useNavigation } from "@react-navigation/native";

const VerifyAccount = () => {
  const navigation: any = useNavigation();

  function handleUpdatePassword() {
    navigation.navigate("UpdatePassword")
  }

  return (
    <View style={{ flex: 1 }}>
      <EditProfileView
      />
    </View>
  );
};
export default VerifyAccount;
