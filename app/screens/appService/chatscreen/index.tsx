import React, { useState, useEffect } from "react";
import { Image, StatusBar, Text, View } from "react-native";
import ChatScreenView from "./components/chatscreen";
import { colors } from "../../../theme/colors";
import styles from "./components/styles";
import Button from "../../../components/Button";
import strings from "../../../components/locales";
import { verticalScale } from "../../../utils/scale";
import { LINE_IMAGE, USER_ICON } from "../../../theme/constantImages";
import { fonts } from "../../../theme/Fonts";

const ChatScreen = () => {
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

  function handleChattingList({ item, index }: any) {
    return (
      <View>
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
            <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(12) }}>12:00</Text>
          </View>
        </View>
        <Image style={styles.borderStyles} source={LINE_IMAGE} />
      </View>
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
