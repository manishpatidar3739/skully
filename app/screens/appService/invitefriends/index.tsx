import React, { useContext, useState } from "react";
import { Share, View,Linking,Platform } from "react-native";
import InviteFriendsView from "./components/invitefriends";
import SendSMS from 'react-native-sms';
import { UserContext } from "../../../utils/UserContext";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
// import Share from 'react-native-share';

const InviteFriends = () => {
  const { userData }: any = useContext(UserContext);

  function handleInviteFrnds() {
    // if (userData?.data?.data?.attributes?.phone_number) {
    //   SendSMS.send(
    //     {
    //       body: `Hey, I want to invite you to my app! Download it from this link: ${'https://skullyproject.page.link/bjYi?id="skullyDemo'}`,
    //       recipients: ['9981373973'],
    //       // recipients: [`${userData?.data?.data?.attributes?.phone_number}`],
    //       successTypes: ['sent', 'queued'],
    //       allowAndroidSendWithoutReadPermission: true,
    //     },
    //     (completed: any, canceled: any, error: any) => {
    //       if (completed) {
    //         console.log('SMS sent successfully');
    //       } else if (canceled) {
    //         console.log('SMS has been canceled');
    //       } else if (error) {
    //         console.log('Error while sending SMS:', error);
    //       }
    //     }
    //   );
    // } else {
    //   showCustomAlertMessage('Error', 'Please update phone number', 'danger', '', 'top', '', 2500, { height: 110 });
    // }
  };

  return (
    <View style={{ flex: 1 }}>
      <InviteFriendsView
      handleInviteFrnds={handleInviteFrnds}
      />
    </View>
  );
};
export default InviteFriends;
