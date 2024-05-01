import React, { useState } from "react";
import { View } from "react-native";
import Helpscreenview from "./components/helpscreen";
import { useNavigation } from "@react-navigation/native";

const HelpScreenView = () => {
  const navigation: any = useNavigation();

  function handleReportProblem() {
    navigation.navigate("ReportProblem")
  }
 
  return (
    <View style={{ flex: 1 }}>
      <Helpscreenview
      handleReportProblem={handleReportProblem}
      />
    </View>
  );
};
export default HelpScreenView;
