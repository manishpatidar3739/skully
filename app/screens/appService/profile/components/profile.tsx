import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const ProfileView = (props: any) => {

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>

      <TouchableOpacity onPress={() => props.handleLogout()}>
        <Text>Logout</Text>

      </TouchableOpacity>
    </View>
  );
};

export default ProfileView;
