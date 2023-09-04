import React, { useState, useEffect } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import ChatScreenView from "./components/chatscreen";
import { colors } from "../../../theme/colors";
import styles from "./components/styles";
import { verticalScale } from "../../../utils/scale";
import { LINE_IMAGE, USER_ICON } from "../../../theme/constantImages";
import { fonts } from "../../../theme/Fonts";
import { useNavigation } from "@react-navigation/native";

const ChatScreen = () => {
  const navigation: any = useNavigation();

  const [chattingList, setChattingList] = useState([
    {
      name: 'Mohit Soni'
    },
    {
      name: 'Rahul Soni'
    },
    {
      name: 'Yash'
    },
    {
      name: 'Virat'
    },
    {
      name: 'Rahul Soni'
    },
    {
      name: 'Yash'
    },
    {
      name: 'Virat'
    },
    {
      name: 'Rahul Soni'
    },
    {
      name: 'Yash'
    },
    {
      name: 'Virat'
    },
  ]);

  function handleUser(){
    // navigation.navigate("UserChatScreen");
  }
  function handleChattingList({ item, index }: any) {
    return (
      <TouchableOpacity onPress={handleUser}>
        <View style={styles.followerItemContainer}>
          <View style={styles.firstContainer}>
            <View style={styles.imageContainer}>
              <Image resizeMode="contain" style={styles.userImageStyle} source={USER_ICON} />
              <View style={styles.userDetailContain}>
                <Text style={styles.userNameText}>{item.name}</Text>
                <Text style={styles.followTextStyle}>{'hi rahul'}</Text>
              </View>
            </View>
          </View>
          <View style={{ flex: 1, alignItems: 'flex-end' }}>
            <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(12),color:colors.blackCommonColor }}>12:00</Text>
          </View>
        </View>
        <Image style={styles.borderStyles} source={LINE_IMAGE} />
      </TouchableOpacity>
    )
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      <ChatScreenView
        chattingList={chattingList}
        handleChattingList={handleChattingList} />
    </View>
  );
};
export default ChatScreen;
