import React from "react";
import { View } from "react-native";
import UserChatScreenView from "./components/userchatscreen";
import { colors } from "../../../theme/colors";
import { useNavigation } from "@react-navigation/native";

const UserChatScreen = () => {
  const navigation: any = useNavigation();

  function handleBack() {
    navigation.goBack(null);
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      <UserChatScreenView
      handleBack={handleBack}
      />
    </View>
  );
};
export default UserChatScreen;
