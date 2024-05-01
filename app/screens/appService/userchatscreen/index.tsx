import React, { useCallback, useContext, useEffect, useState } from "react";
import { Alert, Image, Keyboard, Platform, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import UserChatScreenView from "./components/userchatscreen";
import { colors } from "../../../theme/colors";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import {
  ActionCable,
  Cable,
  // @ts-ignore
} from '@kesha-antonov/react-native-action-cable';
import { UserContext } from "../../../utils/UserContext";
import ChatService from "./components/chatService";
import styles from "./components/styles";
import { GiftedChat, IMessage } from "react-native-gifted-chat";
import { verticalScale } from "../../../utils/scale";
import { ATTACHMENT_ICON, EMOJI_ICON, SEND_ICON } from "../../../theme/constantImages";
import { fonts } from "../../../theme/Fonts";
import { setAdjustPan, setAdjustResize } from 'rn-android-keyboard-adjust';
import ImageLoader from "../../../components/ImageLoader/imageloader";
import EmojiSelector, { Categories } from "react-native-emoji-selector";
import { DimensionsScale } from "../../../theme/Dimensions";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import PushNotification from "react-native-push-notification";
import { ACTION_CABLE_URL } from "../../../services/config";

const UserChatScreen = (props: any) => {
  const params = props?.route?.params;
  const { userData }: any = useContext(UserContext);
  const navigation: any = useNavigation();
  const [messages, setMessages]: any = useState([]);
  const [updateMessage, setUpdatedMessage]: any = useState([]);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [optionModal, setOptionModal] = useState(false);
  const [channelName, setChannelName] = useState<any>('');
  const [seenLastTime, setSeenLastTime] = useState<any>('');
  const [user, updateUser] = useState({
    _id: '',
    name: '',
  })
  const [sendMsg, setSendMsg] = useState('');
  const [isEmoji, setIsEmoji] = useState<boolean>(false);
  const [newChannel, setNewChannel] = useState<any>(null);
  const [flag, setFlag] = useState<any>(0);
  const isFocused = useIsFocused();

  useEffect(() => {
    const actionCable = ActionCable.createConsumer(ACTION_CABLE_URL)
    const cable = new Cable({})
    const receiver_id = params?.data?.id;
    const current_user_id = userData?.data?.data?.id;
    setNewChannel(new ChatService({ actionCable, cable, receiver_id, current_user_id }))
  }, [])

  function handleBack() {
    navigation.goBack(null);
  };

  useEffect(() => {
    setAdjustResize();
    return () => {
      setAdjustPan();
    };
  }, [])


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
  
  useEffect(() => {
    if (newChannel) {
      newChannel.channel.on('received', async (data: any) => {
        if (data?.history) {
          setChannelName(data?.history[0]?.channel_name)
          const dateString = data?.receiver_last_online_at;
          const formattedDate = formatDateForChatList(dateString);
          if(data.receiver_online){
            setSeenLastTime('online')
          } else {
            setSeenLastTime(data?.receiver_last_online_at ? formattedDate : null)
          }
          const result = data?.history.map((childSnapshot: any) => {
            return (
              {
                _id: childSnapshot.chat_message_uid,
                text: childSnapshot.message,
                createdAt: childSnapshot.sent_at,
                user: {
                  _id: childSnapshot._id ? childSnapshot._id : null,
                  name: childSnapshot.sender_username,
                  avatar: params.data.attributes.profile_picture_url,
                },
                sent: true,
                received: childSnapshot.read,
              }
            )
          });
          setMessages(result);
          setUpdatedMessage(result);
        } else if (data?.history == undefined) {
          setChannelName(data[0]?.channel_name)
          const result = data?.map((childSnapshot: any) => {
            return (
              {
                _id: childSnapshot.chat_message_uid,
                text: childSnapshot.message,
                createdAt: childSnapshot.sent_at,
                user: {
                  _id: childSnapshot._id ? childSnapshot._id : null,
                  name: childSnapshot.sender_username,
                  avatar: params.data.attributes.profile_picture_url,
                },
                sent: true,
                received: childSnapshot.read,
              }
            )
          });
          const dataArr = data;
          const firstAsLast = dataArr[0];
          if (firstAsLast?.receiver?.online == false) {
            handleNotificationSendTouUser(firstAsLast)
          }
          setMessages(result);
          setUpdatedMessage(result);
        }
      });
    }
    return () => {
      if (newChannel) {
        newChannel.unsubscribe();
      }
    };
  }, [newChannel])


  async function handleNotificationSendTouUser(firstAsLast: any) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const params = {
          channel_name: firstAsLast?.channel_name,
          receiver_id: firstAsLast?.receiver?.id,
          sender_id: firstAsLast?._id,
        };
        await apiCall('POST', apiEndPoints.SEND_NOTIFICATION, params, header);
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

  useEffect(() => {
    let newUser = userData?.data?.data;
    let newUserObj = {
      _id: newUser?.id,
      name: newUser?.attributes?.name,
    };
    updateUser(newUserObj);
  }, [userData])

  const handleMessage = (value: any) => {
    newChannel.sendMessage({
      message: value.text,
      receiver_id: params?.data?.id,
      current_user_id: userData?.data?.data?.id,
      chat_message_uid: value._id
    });
  };


  const sendMessages = (messages: any) => {
    setMessages((preMsg: any) => GiftedChat.append(preMsg, messages))
    handleMessage(messages[0]);
  };


  function handleEmoji() {
    // setKeyboardVisible(true)
    // setIsEmoji(true);
  }

  const renderInputToolbar = (itemProps: any) => {
    const textLength = sendMsg.trim().length;

    return (
      <>
        <View style={[styles.inputView]}>
          <View style={{ flex: 0.8, backgroundColor: colors.primaryThemeGradient }}>
            <TouchableOpacity
              style={[styles.iconStyle, { zIndex: 999999, width: verticalScale(40), height: verticalScale(40) }]}
            >
              <ImageLoader
                mainImageStyle={[styles.iconStyle, { width: verticalScale(40), height: verticalScale(40), borderRadius: 20 }]}
                source={{ uri: userData?.data?.data?.attributes?.profile_picture_url }} />
            </TouchableOpacity>
          </View>

          <View style={[styles.inputIcon, { flex: 4.2, height: verticalScale(50) }]}>
            <View
              style={{
                width: DimensionsScale.width / 1.6,
                padding: 10
              }}>
              <TextInput
                value={sendMsg}
                // onFocus={handleTextInputFocus}
                onChangeText={text => setSendMsg(text)}
                placeholder='Write a message...'
                placeholderTextColor={colors.blackCommonColor}
                style={[styles.txtInput, {
                  fontFamily: fonts.light,
                  color: colors.blackCommonColor,
                  paddingLeft: Platform.OS === 'android' ? 7 : 10,
                  marginBottom: isEmoji ? verticalScale(250) : 0,
                  zIndex: 999999,
                  maxHeight: verticalScale(60),
                  padding: 10
                }]}
                textAlignVertical='center'
                multiline
                autoCorrect={true}
              />
              {
                isEmoji &&
                <View style={{
                  width: '100%',
                  height: 200,
                  position: "absolute",
                  bottom: 0, alignSelf: "center",
                  backgroundColor: colors.secondaryThemeColor
                }}>
                  <EmojiSelector
                    category={Categories.all}
                    onEmojiSelected={(emoji: any) => setSendMsg((prev: any) => (prev + emoji))}
                    columns={8}
                    theme={'white'}
                    showSearchBar={true}
                    showTabs={true}
                    showHistory={false}
                    showSectionTitles={true}
                  />
                </View>
              }
            </View>

            {
              sendMsg.trim() == "" && !isEmoji
                ?
                <>
                  {/* <TouchableOpacity onPress={() => handleEmoji()} style={[{ position: "absolute", right: 50, zIndex: 9999, backgroundColor: 'reds' }]}>
                    <Image
                      resizeMode='contain'
                      style={[styles.iconStyle]}
                      source={EMOJI_ICON} />
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.iconStyle, { position: "absolute", right: 20 }]}>
                    <Image
                      resizeMode='contain'
                      style={[styles.iconStyle]}
                      source={ATTACHMENT_ICON} />
                  </TouchableOpacity> */}
                </>
                :
                null
            }
          </View>
          <View style={{ flex: 1, alignItems: 'center' }}>
            <TouchableOpacity
              style={[styles.iconStyle, { opacity: textLength > 0 ? 1 : 0.2 }]}
              onPress={() => {
                if (textLength > 0) {
                  setSendMsg('')
                  itemProps.onSend({ text: sendMsg.trim() }, true);
                }
              }}
            >
              <Image style={{
                width: verticalScale(25),
                height: verticalScale(25)
              }}
                source={SEND_ICON} />
            </TouchableOpacity>
          </View>

        </View>
      </>
    );
  }

  useEffect(() => {
    // Add event listeners for keyboard events
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', handleKeyboardShow);
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', handleKeyboardHide);

    // Remove event listeners when component unmounts
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const handleKeyboardShow = (e: KeyboardEvent) => {
    setKeyboardVisible(true);
  };

  const handleKeyboardHide = () => {
    setKeyboardVisible(false);
  };

  //   const handleTextInputFocus = () => {
  //     if (keyboardVisible) {
  //         Keyboard.dismiss()
  //         if (Platform.OS == 'ios') {
  //             setTimeout(() => {
  //                 setIsEmoji(true)
  //             }, 100);
  //         } else {
  //             setIsEmoji(true)
  //         }
  //     } else {
  //         setIsEmoji(!isEmoji)
  //         Keyboard.dismiss()
  //     }
  // };

  function handleProfile() {
    navigation.navigate("OtherUserProfile", { data: params?.data })
  }

  function handleOptionModal() {
    setOptionModal(true)
  };

  function handleDeleteMessage() {
    Alert.alert(
      '',
      'Are you sure you want to delete all messages?',
      [
        { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
        { text: 'Yes', onPress: () => handleConfirmDelete() },
      ],
      { cancelable: false }
    )
  }

 async function handleConfirmDelete() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const firstAsLast = messages[0];
        const params = {
          channel_name: channelName,
        };
      const res =  await apiCall('DELETE', apiEndPoints.DELETE_ALL_MESSAGES, params, header);
      if (res.status == 200) {
        setOptionModal(false);
        navigation.navigate("Chat")
      }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  return (
    <TouchableWithoutFeedback style={{ flex: 1, backgroundColor: 'red' }} onPress={() => Keyboard.dismiss()}>
      <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor, alignItems: 'center', justifyContent: 'center' }}>
        <UserChatScreenView
          handleBack={handleBack}
          userData={userData}
          handleOptionModal={handleOptionModal}
          otherUserProfile={params?.data}
          params={params}
          seenLastTime={seenLastTime}
          renderInputToolbar={renderInputToolbar}
          sendMessages={sendMessages}
          user={user}
          optionModal={optionModal}
          handleDeleteMessage={handleDeleteMessage}
          setOptionModal={setOptionModal}
          handleProfile={handleProfile}
          messages={messages}
        />

      </View>
    </TouchableWithoutFeedback>

  );
};
export default UserChatScreen;
