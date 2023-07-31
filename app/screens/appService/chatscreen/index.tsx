import React, { useState, useEffect } from "react";
import { StatusBar, View } from "react-native";
import ChatScreenView from "./components/chatscreen";
import { colors } from "../../../theme/colors";

const ChatScreen = (props: any) => {
  
  return (
    <View style={{ flex: 1, backgroundColor:colors.commonWhiteColor }}>
      <ChatScreenView 
       />
    </View>
  );
};
export default ChatScreen;
