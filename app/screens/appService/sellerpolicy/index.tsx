
import React, { useState } from "react";
import { View } from 'react-native';
import SellerPolicyScreenView from "./components/sellerpolicy";
import { useNavigation } from "@react-navigation/native";

const SellerPolicyScreen = () => {
  const navigation: any = useNavigation();
  const [loading, setLoading] = useState(false);

  function handlebackButton() {
    navigation.goBack(null);
  };
  
  return (
    <View style={{ flex: 1 }}>
      <SellerPolicyScreenView
        handlebackButton={handlebackButton}
        loading={loading}
      />
    </View>
  );
};
export default SellerPolicyScreen;