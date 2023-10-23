import React, { useContext, useEffect, useState } from "react";
import { Image, Text, View } from "react-native";
import NotificationListView from "./components/notificationlist";
import styles from "./components/styles";
import { LINE_IMAGE, NOTIFICATION_MENU_ICON, USER_ICON } from "../../../theme/constantImages";
import { useIsFocused } from "@react-navigation/native";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import ImageLoader from "../../../components/ImageLoader/imageloader";

const NotificationList = () => {
  const [notificationList, setNotificationList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const isFocused = useIsFocused();
  const { userData }: any = useContext(UserContext);

  useEffect(() => {
    handleList();
  }, [isFocused]);

  async function handleList() {
    // setIsLoading(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData.headers['access-token'],
        'client': userData.headers.client,
        'uid': userData.headers.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.SEND_NOTIFICATION, null, header);
        if (res.status == 200) {
          setIsLoading(false);
          setNotificationList(res?.data?.data)
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

  function handleNotification({item,index}:any) {
    console.log("🚀 ~ file: index.tsx:48 ~ handleNotification ~ item:", item)
    return (
      <View style={styles.mainNotificationContain}>
        <View style={styles.notificationContainer}>
          <View style={[styles.notificationContainer, { flex: 5.5 }]}>
            <ImageLoader mainImageStyle={styles.userProfileStyle} source={{ uri: item?.attributes?.notification_sender_profile_picture_url }} />
            <Text numberOfLines={2} style={styles.notificationDecrptn}>{item?.attributes?.message}</Text>
          </View>
          <View style={{ flex: 0.5 }}>
            <Image style={styles.menuIconStyle} source={NOTIFICATION_MENU_ICON} />
          </View>
        </View>
        <Image style={styles.borderStyles} source={LINE_IMAGE} />
      </View>
    )
  }

  return (
    <View style={{ flex: 1 }}>
      <NotificationListView
        notificationList={notificationList}
        isLoading={isLoading}
        handleNotification={handleNotification}
      />
    </View>
  );
};
export default NotificationList;
