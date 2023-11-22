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
import ImageLoader from "../../../components/ImageLoader/imageloader";
import {
  ActionCable,
  Cable,
  // @ts-ignore
} from '@kesha-antonov/react-native-action-cable';
import { ACTION_CABLE_URL } from "../../../services/config";
import ChatService from "./components/chatService";
import { useAuth } from "../../../contexts/Auth";
const ChatScreen = () => {
  const { userData, productData,setIsGuest }: any = useContext(UserContext);
  const navigation: any = useNavigation();
  const isFocused: any = useIsFocused();
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [chatSearch, setChatSearch] = useState('');
  const [chattingList, setChattingList] = useState([]);
  const [chattingListData, setChattingListData] = useState([]);
  const [newChannel, setNewChannel] = useState<any>(null);

  useEffect(() => {
    const actionCable = ActionCable.createConsumer(ACTION_CABLE_URL)
    const cable = new Cable({})
    const current_user_id = userData?.data?.data?.id;
    setNewChannel(new ChatService({  actionCable, cable, current_user_id  }))
  }, [isFocused])


  useEffect(() => {
    if (newChannel) {
      newChannel.channel.on('received', async (data: any) => {
      handleChatListing();
      });
    }
  }, [newChannel])
  const { authData } = useAuth();

  useEffect(() => {
    handleChatListing()
  }, [isFocused]);


  async function handleChatListing() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res: any = await apiCall('GET', apiEndPoints.CHAT_LISTING, null, header);
        if (res.status == 200) {
          setIsLoading(false)
          setRefreshing(false);
          if(res?.data.length > 0){
          // Convert the 'last_chat_message_at' values to JavaScript Date objects
          const formattedList = res?.data.map((item: any) => ({
            ...item,
            attributes: {
              ...item.attributes,
              last_chat_message_at: new Date(item.attributes.last_chat_message_at),
            },
          }));
          // @ts-ignore
          const sortedList: any = formattedList.slice().sort((a: any, b: any) => new Date(b.attributes.last_chat_message_at) - new Date(a.attributes.last_chat_message_at));
          setChattingList(sortedList)
          setChattingListData(sortedList);
          } else {
            setChattingList([])
            setChattingListData([]);
          }
        }
      } catch (error: any) {
        setIsLoading(false)
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      setIsLoading(false)
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleUser(item: any, index: any) {
    newChannel.unsubscribe();
    navigation.navigate("UserChatScreen", { data: item });
  };

  
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    handleChatListing();
  }, []);


  function formatDateForChatList(dateString: any) {
    // Parse the input date string into a Date object
    const date = new Date(dateString);

    // Get the current date
    const currentDate: any = new Date();

    // Compare the dates to determine the format
    if (date.toDateString() === currentDate.toDateString()) {
      // Today: Format as 'hh:mmA' (e.g., 11:00AM)
      const timeString = date.toLocaleString('en-US', {
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
      });
      return timeString.replace(/\s/, ''); // Remove the space between time and AM/PM
    } else if (date.toDateString() === new Date(currentDate - 86400000).toDateString()) {
      // Yesterday: Format as 'Yesterday'
      return 'Yesterday';
    } else {
      // Other days: Format as 'DD/MM/YYYY' (e.g., 18/10/2023)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      });
    }
  };


  function handleChattingList({ item, index }: any) {
    // Example usage:
    const dateString = item?.attributes?.last_chat_message_at;
    const formattedDate = formatDateForChatList(dateString);
    return (
      <TouchableOpacity onPress={() => handleUser(item, index)}>
        <View style={[styles.followerItemContainer,{backgroundColor: !item?.attributes?.any_unread_chat_message_by_me ?  '#FBF9F1' : '#F5F3E7'}]}>
          <View style={styles.firstContainer}>
            <View style={styles.imageContainer}>
              <ImageLoader mainImageStyle={styles.userImageStyle} source={{ uri: item?.attributes?.profile_picture_url }} />
              <View style={styles.userDetailContain}>
                <Text style={styles.userNameText}>{item?.attributes?.name}</Text>
                <Text numberOfLines={1} style={[styles.followTextStyle, { width: verticalScale(220),fontFamily: !item?.attributes?.any_unread_chat_message_by_me ? fonts.light :  fonts.heavy }]}>{item?.attributes?.last_chat_message}</Text>
              </View>
            </View>
          </View>
          <View style={{ flex: 1, alignItems: 'flex-end' }}>
            <Text style={{ fontFamily: !item?.attributes?.any_unread_chat_message_by_me ? fonts.light :  fonts.heavy , fontSize: verticalScale(10), color: colors.blackCommonColor }}>{formattedDate}</Text>
          </View>
        </View>
        <Image style={styles.borderStyles} source={LINE_IMAGE} />
      </TouchableOpacity>
    )
  };

  function searchByName(array: any[], searchTerm: string) {
    // Convert the search term to lowercase for case-insensitive search
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    // If the search term is blank or empty, return the original array
    if (searchTerm.length > 0) {
      // Perform the search and return matching items
      return array.filter((item: { attributes: { name: string; }; }) =>
        item.attributes.name.toLowerCase().includes(lowerCaseSearchTerm)
      );
    } else {
      return chattingListData;
    }
  }

  function handleSearching(params: any) {
    setChatSearch(params);
    const searchResult: any = searchByName(chattingList, params);
    setChattingList(searchResult);
  };

  function handleCart() {
    if (authData) {
      navigation.navigate("CartScreen")
    } else {
      // setIsGuest(true)
      navigation.navigate("Guest")
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      <ChatScreenView
        handleCart={handleCart}
        chattingList={chattingList}
        isLoading={isLoading}
        cartItemCount={productData}
        onRefresh={onRefresh}
        refreshing={refreshing}
        handleSearching={handleSearching}
        handleChattingList={handleChattingList}
      />
    </View>
  );
};
export default ChatScreen;
