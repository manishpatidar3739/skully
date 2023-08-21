
import React, { useState } from "react";
import { View } from 'react-native';
import ReportproblemScreenView from "./components/reportproblem";
import { useNavigation } from "@react-navigation/native";

const ReportproblemScreen = () => {
  const navigation: any = useNavigation();
  const [loading, setLoading] = useState(false);

  function handlebackButton() {
    navigation.goBack(null);
  };
  
  return (
    <View style={{ flex: 1 }}>
      <ReportproblemScreenView
        handlebackButton={handlebackButton}
        loading={loading}
      />
    </View>
  );
};
export default ReportproblemScreen;