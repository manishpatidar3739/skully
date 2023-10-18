import React, { ReactNode } from "react";
import { Image, Keyboard,GestureResponderEvent, KeyboardAvoidingView,Text, Platform, StyleSheet, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

import styles from "./styles";
import { verticalScale } from "../../../../utils/scale";
import { BACK_ICON, NOTIFICATION_MENU_ICON, USER_ICON } from "../../../../theme/constantImages";
import { fonts } from "../../../../theme/Fonts";
import { colors } from "../../../../theme/colors";
// import ChatComponent from "../../../../components/ChatComponent/ChatComponent";
import ImageLoader from "../../../../components/ImageLoader/imageloader";
import { Bubble, GiftedChat, IMessage, InputToolbarProps, User } from "react-native-gifted-chat";
// import { ActionCableProvider } from '@kesha-antonov/react-native-action-cable';

interface UserChatScreenViewInterface {
  messages: IMessage[] | undefined;
  sendMessages: ((messages: IMessage[]) => void) | undefined;
  user: User | undefined;
  renderInputToolbar: ((props: InputToolbarProps<IMessage>) => ReactNode) | undefined;
  params: any;
  otherUserProfile: any;
  handleBack: ((event: GestureResponderEvent) => void) | undefined;
}

const UserChatScreenView = (props: UserChatScreenViewInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <View style={{
          alignItems: 'center',
          flexDirection: 'row',
          width: '100%',
          backgroundColor: colors.primaryThemeGradient
        }}>
          <View style={{ flex: 5.5, flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={props.handleBack}
            >
              <Image
                source={BACK_ICON}
                style={{
                  width: verticalScale(24),
                  height: verticalScale(24),
                }}
                resizeMode={'contain'}
              />
            </TouchableOpacity>
            <View style={{ marginLeft: verticalScale(20) }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <ImageLoader mainImageStyle={{
                  width: verticalScale(40),
                  height: verticalScale(40),
                  // marginLeft: verticalScale(20),
                  borderRadius: verticalScale(30)
                }} source={{ uri: props?.otherUserProfile?.attributes?.profile_picture_url }} />

                <View style={{ paddingLeft: verticalScale(10) }}>
                  <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(16),color:colors.blackCommonColor, textTransform:'capitalize' }}>{props?.otherUserProfile?.attributes?.name}</Text>
                  <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(12),color:colors.blackCommonColor }}>Last active time</Text>
                </View>
              </View>
            </View>
          </View>
          <TouchableOpacity style={{ flex: 0.5 }} >
            <Image
              source={NOTIFICATION_MENU_ICON}
              style={{
                width: verticalScale(24),
                height: verticalScale(24),
              }}
              resizeMode={'contain'}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.secondContainer}>
        {/* <ChatComponent 
      params={props.params}
      updateUser={props.otherUserProfile} /> */}
          <KeyboardAvoidingView
                enabled={true}
                style={{ flex: 1 }}
            >
                <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                    <View style={{ flex: 5.2, paddingBottom: verticalScale(30), backgroundColor: colors.primaryThemeGradient }}>
                             <GiftedChat
                            messages={props.messages}
                            onSend={props.sendMessages}
                            user={props.user}
                            renderUsernameOnMessage={true}
                            placeholder=""
                            extraData={props.messages}
                            showUserAvatar={false}
                            alwaysShowSend={true}
                            scrollToBottom={true}
                            quickReplyStyle={{ borderRadius: 2 }}
                            quickReplyTextStyle={{
                                fontFamily: fonts.heavy
                            }}
                            messagesContainerStyle={{
                                width: '100%',
                                marginHorizontal: 0
                            }}
                            inverted={true}
                            timeTextStyle={{ left: { color: colors.secondaryGreyColor }, right: { color: colors.commonWhiteColor } }}
                            renderInputToolbar={props.renderInputToolbar}
                            renderBubble={(props) => {
                                return <Bubble
                                    {...props}
                                    textStyle={{
                                        right: {
                                            color: colors.commonWhiteColor,
                                            fontSize: verticalScale(14),
                                            fontFamily: fonts.light
                                        },
                                        left: {
                                            color: colors.blackColorCode,
                                            fontSize: verticalScale(14),
                                            fontFamily: fonts.light
                                        },
                                    }}
                                    wrapperStyle={{
                                        left: {
                                            backgroundColor: "#F0F0F0",
                                            marginBottom: 10,
                                        },
                                        right: {
                                            backgroundColor: colors.secondaryTabColor,
                                        },
                                    }}
                                />
                            }}
                        />
                 
                       
                    </View>
                </TouchableWithoutFeedback>

            </KeyboardAvoidingView>
      </View>
    </View>
  );
};
export default UserChatScreenView;
