import React, { useState, useEffect, useContext } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import ChatScreenView from "./components/chatscreen";
import { colors } from "../../../theme/colors";
import styles from "./components/styles";
import { verticalScale } from "../../../utils/scale";
import { LINE_IMAGE, USER_ICON } from "../../../theme/constantImages";
import { fonts } from "../../../theme/Fonts";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { apiCall } from "../../../utils/httpClient";
import apiEndPoints from "../../../utils/apiEndPoints";
import { UserContext } from "../../../utils/UserContext";

const ChatScreen = () => {
  const { userData }: any = useContext(UserContext);
  const navigation: any = useNavigation();
  const isFocused: any = useIsFocused();
  const [cartItemCount, setCartItemCount] = useState(0);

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

  useEffect(() => {
    handleList()
  }, [userData, isFocused]);

  async function handleList() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData.headers['access-token'],
        'client': userData.headers.client,
        'uid': userData.headers.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.HOME_LIST, null, header);
        if (res.status == 200) {
          setCartItemCount(res?.data?.data?.my_cart_items_count);
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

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
  function handleCart() {
    navigation.navigate("CartScreen")
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      <ChatScreenView
        handleCart={handleCart}
        chattingList={chattingList}
        cartItemCount={cartItemCount}
        handleChattingList={handleChattingList} />
    </View>
  );
};
export default ChatScreen;
