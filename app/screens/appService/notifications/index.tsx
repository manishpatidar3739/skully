import React, { useContext, useEffect, useState } from "react";
import { View } from "react-native";
import NotificationsView from "./components/notifications";
import apiEndPoints from "../../../utils/apiEndPoints";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { apiCall } from "../../../utils/httpClient";
import { UserContext } from "../../../utils/UserContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused } from "@react-navigation/native";
import AnimatedLottieView from "lottie-react-native";
import { BUTTON_LOADER } from "../../../theme/lottiejson";

const Notifications = () => {
  const { userData, setUserData }: any = useContext(UserContext);
  const [IsLoader, setIsLoader] = useState(false)
  const [toggleNotification, setToggleNotification] = useState<any>(userData?.data?.data?.attributes?.push_notification);

  async function handleEnableNotification() {
    setIsLoader(true);
    setToggleNotification(!toggleNotification)
    try {
      try {
        const header = {
          'Content-Type': 'application/json',
          'access-token': userData?.headers['access-token'],
          'client': userData?.headers?.client,
          'uid': userData?.headers?.uid
        }
        let data = {
          "push_notification": !toggleNotification
        }
        try {
          const res = await apiCall('PUT', apiEndPoints.CREATE_SELLER_POLICY, data, header);
          if (res.status == 200) {
            setIsLoader(false);
            await AsyncStorage.setItem('userData', JSON.stringify(res));
            await setUserData(res);
            showCustomAlertMessage('Success', 'Push Notification Successfully Updated', 'success')
          };
        } catch (error: any) {
          setIsLoader(false);
          showCustomAlertMessage('Error', error.errors[0], 'danger');
        }
      } catch (error: any) {
        setIsLoader(false);
        showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    } catch (error: any) {
      setIsLoader(false);
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };
  return (
    <View style={{ flex: 1 }}>
      <NotificationsView
        handleEnableNotification={handleEnableNotification}
        toggleNotification={toggleNotification}
      />
      {IsLoader && <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)', flex: 1, position: 'absolute', zIndex: 9999, bottom: 0, top: 0, left: 0, right: 0, alignItems: 'center', justifyContent: 'center' }}>
        <AnimatedLottieView
          style={{ width: 50, height: 50 }}
          source={BUTTON_LOADER} autoPlay loop />
      </View>}
    </View>
  );
};
export default Notifications;
