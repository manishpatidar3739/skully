
import React, { useState } from "react";
import { View } from 'react-native';
import AppfeedBackScreenView from "./components/appfeedbackscreen";
import { useNavigation } from "@react-navigation/native";

const AppfeedBackScreen = () => {
  const navigation: any = useNavigation();
  const [loading, setLoading] = useState(false);

  function handlebackButton() {
    navigation.goBack(null);
  };
  
  return (
    <View style={{ flex: 1 }}>
      <AppfeedBackScreenView
        handlebackButton={handlebackButton}
        loading={loading}
      />
    </View>
  );
};
export default AppfeedBackScreen;