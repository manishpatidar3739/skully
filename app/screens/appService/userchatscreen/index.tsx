import React, { useCallback, useContext, useEffect, useState } from "react";
import { Image, Keyboard, Platform, TextInput, TouchableOpacity, View } from 'react-native';
import UserChatScreenView from "./components/userchatscreen";
import { colors } from "../../../theme/colors";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import {
  ActionCable,
  Cable,
} from '@kesha-antonov/react-native-action-cable'
import { UserContext } from "../../../utils/UserContext";
import ChatService from "./components/chatService";
import styles from "./components/styles";
import { GiftedChat, IMessage } from "react-native-gifted-chat";
import { verticalScale } from "../../../utils/scale";
import { ATTACHMENT_ICON, EMOJI_ICON, SEND_ICON, USER_ICON } from "../../../theme/constantImages";
import { fonts } from "../../../theme/Fonts";
import { setAdjustPan, setAdjustResize } from 'rn-android-keyboard-adjust';
import ImageLoader from "../../../components/ImageLoader/imageloader";

const UserChatScreen = (props: any) => {
  const params = props?.route?.params;
  const { userData }: any = useContext(UserContext);
  const navigation: any = useNavigation();
  const [messages, setMessages]: any = useState([]);
  console.log("🚀 ~ file: index.tsx:24 ~ UserChatScreen ~ messages:", messages)
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [user, updateUser] = useState({
    _id: '',
    name: '',
  })
  const [sendMsg, setSendMsg] = useState('');
  const [isEmoji, setIsEmoji] = useState<boolean>(false);
  const [newChannel, setNewChannel] = useState<any>(null);
  const isFocused = useIsFocused();

  useEffect(() => {
    const actionCable = ActionCable.createConsumer('wss://4997-103-9-12-74.ngrok-free.app/cable')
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

  useEffect(() => {
    if (newChannel) {
      newChannel.channel.on('received', async (data: any) => {
        console.log("🚀 ~ file: index.tsx:57 ~ newChannel.channel.on ~ data:", data)
        console.log("🚀 ~ file: index.tsx:71 ~ result ~ data?.history:", data?.history)

        if (data?.history) {
          const result = data?.history.map((childSnapshot: any) => {
            return (
              {
                _id: childSnapshot.chat_message_uid,
                text: childSnapshot.message,
                createdAt: new Date(),
                user: {
                  _id: childSnapshot._id ? childSnapshot._id : null,
                  name: childSnapshot.sender_username,
                },
              }
            )
          });
          setMessages(result);

        } else {
          const result = {
            _id: data.chat_message_uid,
            text: data.message,
            createdAt: new Date(),
            user: {
              _id: data._id ? data._id : null,
              name: data.sender_username,
            },
          }
          const newArray = [result, ...messages];
          setMessages(newArray);
        }

      });
    }
  }, [newChannel]);

  // useEffect(() =>{
  //  if (newChannel) {
  //     newChannel.channel.on('received', async (data: any) => {


  //     });
  //   };
  // },[messages])



  useEffect(() => {
    let newUser = userData?.data?.data;
    let newUserObj = {
      _id: newUser?.id,
      name: newUser?.attributes?.name,
    };
    updateUser(newUserObj);
  }, [])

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

  // const sendMessages = useCallback((messages = []) => {
  //   setMessages((previousMessages: any) =>
  //     GiftedChat.append(previousMessages, messages),
  //   )
  // }, [])


  const renderInputToolbar = (itemProps: any) => {
    return (
      <>
        <View style={[styles.inputView]}>

          <View style={{ flex: 0.8, backgroundColor: colors.primaryThemeGradient }}>
            <TouchableOpacity
              style={[styles.iconStyle, { zIndex: 999999, width: verticalScale(40), height: verticalScale(40) }]}
            >
               <ImageLoader 
               mainImageStyle={[styles.iconStyle, { width: verticalScale(40), height: verticalScale(40), borderRadius:20 }]}
              source={{ uri: userData?.data?.data?.attributes?.profile_picture_url }} />
            </TouchableOpacity>
          </View>

          <View style={[styles.inputIcon, { flex: 4.2 }]}>
            <TextInput
              value={sendMsg}
              onChangeText={text => setSendMsg(text)}
              placeholder='Write a message...'
              placeholderTextColor={colors.blackCommonColor}
              style={[styles.txtInput, {
                // paddingTop: Platform.OS === 'ios' ? 17 : 0,
                padding: 10,
                fontFamily: fonts.light,
                color: colors.blackCommonColor,
                paddingLeft: Platform.OS === 'android' ? 7 : 10,
                marginBottom: isEmoji ? verticalScale(250) : 0,
                zIndex: 999999
              }]}
              textAlignVertical='center'
              multiline
              autoCorrect={true}
            />
            {
              sendMsg.trim() == "" && !isEmoji
                ?
                <>
                  <TouchableOpacity style={[styles.iconStyle, { position: "absolute", right: 50 }]}>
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
                  </TouchableOpacity>
                </>
                :
                null
            }
          </View>

          <View style={{ flex: 1, alignItems: 'center' }}>
            <TouchableOpacity
              style={[styles.iconStyle, { opacity: sendMsg.length > 0 ? 1 : 0.2 }]}
              onPress={() => {
                if (sendMsg.length > 0) {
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



  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor, alignItems: 'center', justifyContent: 'center' }}>
      <UserChatScreenView
        handleBack={handleBack}
        otherUserProfile={params?.data}
        params={params}
        renderInputToolbar={renderInputToolbar}
        sendMessages={sendMessages}
        user={user}
        messages={messages}
      />
    </View>
  );
};
export default UserChatScreen;
