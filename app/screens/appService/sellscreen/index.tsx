import React, { useState, useEffect } from "react";
import { StatusBar, View } from "react-native";
import SellScreenView from "./components/sellscreen";
import { colors } from "../../../theme/colors";

const SellScreen = (props: any) => {
  
  return (
    <View style={{ flex: 1, backgroundColor:colors.commonWhiteColor }}>
      <SellScreenView 
       />
    </View>
  );
};
export default SellScreen;
