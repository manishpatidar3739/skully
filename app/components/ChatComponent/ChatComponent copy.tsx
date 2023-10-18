import * as React from 'react';
import { Image, Keyboard, KeyboardAvoidingView, Platform, StyleSheet, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { GiftedChat, Bubble, InputToolbar } from "react-native-gifted-chat";
import { useEffect, useState } from 'react';
// import FirebaseGroupChat from './FirebaseGroupChat';
// import { getStorageData, heightFromPercentage, setStorageData } from '../../framework/src/Utilities';
import { colors } from '../../theme/colors';
import { verticalScale } from '../../utils/scale';
import { ATTACHMENT_ICON, EMOJI_ICON, SEND_ICON, USER_ICON, USER_ICON_TAB_BAR } from '../../theme/constantImages';
import { fonts } from '../../theme/Fonts';
interface GroupChatProps {
    route?: any;
    groupName?: any;
    groupID?: any;
    userImage?: any;
    navigation?: any;
    groupImage?: any;
}
export default function ChatComponent(props: GroupChatProps) {
    // const [messages, updateMessages] = useState([]);
    const [messages, setMessages]: any = useState([]);
    const [keyboardVisible, setKeyboardVisible] = useState(false);
    const [user, updateUser] = useState({
        email: '',
        _id: '',
        name: '',
        avatar: '',
    })
    const [userDetails, setUserDetails] = useState('')
    const [sendMsg, setSendMsg] = useState('');
    const [isEmoji, setIsEmoji] = useState<boolean>(false);

    const [groupMembers, setGroupMembers] = useState([])
    useEffect(() => {
        // setStorageData('groupID', props?.groupID)
        // fetchGroupMembers(props?.groupID)
    }, [props?.groupID])
    // const fetchGroupMembers = async (groupId: any) => {
    //     const groupsRef = firebase.database().ref('groups');
    //     const snapshot = await groupsRef.child(groupId).once('value');
    //     let userDetails1 = await getStorageData('fullDetails', true);
    //     setUserDetails(userDetails1.data.attributes.membership_id)
    //     if (snapshot.exists()) {
    //         const groupData = snapshot.val();
    //         if (groupData.members && Array.isArray(groupData.members)) {
    //             const members = groupData.members.map((member: {
    //                 attributes: any;
    //                 memberDetails: any; memberId: any; displayName: any;
    //             }) => {
    //                 return {
    //                     memberId: member.memberId,
    //                     displayName: member?.attributes?.full_name || '',
    //                     memberDetails: member?.attributes
    //                 };
    //             });
    //             setGroupMembers(members)
    //             return members;
    //         } else {
    //             console.log('Members array not found in the group:', groupId);
    //         }
    //     } else {
    //         console.log('Group with groupId:', groupId, 'does not exist.');
    //     }
    // };
    const parse = (message: any) => {
        const { user, text, timestamp } = message.val();
        const { key: _id } = message;
        const createdAt = new Date(timestamp)
        return { _id, createdAt, text, user };
    }
    useEffect(() => {
        let newUser = props?.route;
        let newUserObj = {
            _id: newUser?.uid,
            name: newUser?.displayName,
            avatar: props?.userImage || USER_ICON,
            email: newUser?.email
        }
        updateUser(newUserObj)
        // firebase.database().ref(`groups/${props?.groupID}/messages`).on('value', snapshot => {
        //     const messages: { _id: string | null; createdAt: Date; text: any; user: any; }[] = [];
        //     snapshot.forEach(childSnapshot => {
        //         messages.push(
        //             parse(childSnapshot)
        //         );
        //     });
        //     getData(messages)
        // });
        return () => {
            // FirebaseGroupChat.off();
        }
    }, []);
    // const getData = (messagesNew: any) => {
    //     updateMessages(messagesNew)
    // }
    const sendMessages = (messages: any) => {
        setMessages((preMsg: any) => GiftedChat.append(preMsg, messages))
        // messages.forEach((item: { text: any; user: any; }) => {
        //     // const message = {
        //     //     text: item.text,
        //     //     timestamp: firebase.database.ServerValue.TIMESTAMP,
        //     //     user: item.user
        //     // }
        //     // firebase.database().ref(`groups/${props.groupID}/messages`).push(message)
        // })
    }
    const renderInputToolbar = (itemProps: any) => {
        return (
            <>
                <View style={[styles.inputView, { paddingBottom: keyboardVisible && Platform.OS == 'ios' ? 55 : 0 }]}>

                    <View style={{ flex: 0.8, backgroundColor: colors.primaryThemeGradient }}>
                        <TouchableOpacity
                            style={[styles.iconStyle, { zIndex: 999999, width: verticalScale(40), height: verticalScale(40) }]}
                        >
                            <Image style={[styles.iconStyle, { width: verticalScale(40), height: verticalScale(40) }]}
                                source={USER_ICON} />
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
        <View style={{ flex: 1 }}>
            <KeyboardAvoidingView
                enabled={true}
                // behavior={Platform.OS == 'ios' ? 'padding' : undefined}
                style={{ flex: 1 }}
            >
                <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                    <View style={{ flex: 5.2, paddingBottom: verticalScale(30), backgroundColor: colors.primaryThemeGradient }}>
                        <GiftedChat
                            messages={messages}
                            onSend={sendMessages}
                            user={user}
                            renderUsernameOnMessage={true}
                            placeholder=""
                            showUserAvatar={true}
                            alwaysShowSend={true}
                            scrollToBottom={true}
                            quickReplyStyle={{ borderRadius: 2 }}
                            quickReplyTextStyle={{
                                fontFamily: fonts.heavy
                            }}
                            messagesContainerStyle={{
                                width: '100%',
                                paddingBottom: verticalScale(20),
                                marginHorizontal: 0
                            }}
                            inverted={true}
                            timeTextStyle={{ left: { color: colors.secondaryGreyColor }, right: { color: colors.commonWhiteColor } }}
                            renderInputToolbar={renderInputToolbar}
                            // renderSend={renderInputToolbar}
                            // renderSend={
                            //     (sendProps: any) => {
                            //         return (
                            //             <View style={{
                            //                 flexDirection: "row",
                            //                 alignItems: 'center'
                            //             }}>
                            //                 <TouchableOpacity>
                            //                     <Image
                            //                         resizeMode='contain'
                            //                         style={{
                            //                             height: 45, width: 45, borderRadius: 0
                            //                         }}
                            //                         source={ATTACHMENT_ICON} />
                            //                 </TouchableOpacity>
                            //                 <TouchableOpacity onPress={() => {
                            //                     if (sendProps.text.trim() && sendProps.onSend) {
                            //                         sendProps.onSend({ text: sendProps.text.trim() }, true)
                            //                     }
                            //                 }
                            //                 }
                            //                 >
                            //                     <Image style={{
                            //                         height: 45, width: 45, borderRadius: 0
                            //                     }}
                            //                         source={SEND_ICON} />
                            //                 </TouchableOpacity>
                            //             </View>
                            //         )
                            //     }
                            // }
                            renderBubble={(props) => {
                                return <Bubble
                                    {...props}
                                    textStyle={{
                                        right: {
                                            color: colors.commonWhiteColor,
                                            fontSize: verticalScale(14),
                                            fontFamily:fonts.light
                                        },
                                        left: {
                                            color: colors.blackColorCode,
                                            fontSize: verticalScale(14),
                                            fontFamily:fonts.light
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

                        {/* <TouchableOpacity
                        onPress={() => {
                            const newMessage: any = {
                                _id: Math.round(Math.random() * 1000000),
                                text: 'Custom message', // Add your custom message here
                                createdAt: new Date(),
                                user: { user },
                            };
                            handleSend(newMessage);
                        }}
                        style={{
                            backgroundColor: 'blue',
                            padding: 10,
                            width: 60,
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Text style={{ color: 'white' }}>Send</Text>
                    </TouchableOpacity> */}

                    </View>
                </TouchableWithoutFeedback>

            </KeyboardAvoidingView>
        </View>
    );
}
const styles = StyleSheet.create({
    headerView: {
        flexDirection: "row",
        paddingHorizontal: 20,
        alignItems: "flex-end",
        backgroundColor: colors.primaryThemeGradient,
        flex: 0.8
    },
    menuIconStyle: {
        width: verticalScale(24),
        height: verticalScale(24),
    },
    groupnameTxt: {
        fontSize: verticalScale(15),
        color: colors.blackColorCode,
        fontFamily: fonts.heavy,
        maxWidth: verticalScale(250)
    },
    iconStyle: {
        height: verticalScale(25),
        width: verticalScale(25),
    },
    txtInput: {
        borderWidth: 0.5,
        borderColor: colors.darkGreyColor,
        borderRadius: 8,
        flex: 1,
        minHeight: verticalScale(45),
        maxHeight: verticalScale(250),
        fontFamily: fonts.light,
        textAlignVertical: 'center',
    },
    inputView:
    {
        flexDirection: "row",
        width: '100%',
        alignItems: 'center',
        backgroundColor: colors.primaryThemeGradient
    },
    inputIcon: {
        flex: 4,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.primaryThemeGradient
    },
    ImageView: { width: 35, height: 35, borderRadius: 30 },
    modal: {
        justifyContent: 'flex-end',
        margin: 0,
        flex: 0.5,
        top: '42%',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 999
    }
})