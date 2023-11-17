import React, { useContext, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import NotificationListView from "./components/notificationlist";
import styles from "./components/styles";
import { LINE_IMAGE, NOTIFICATION_MENU_ICON, USER_ICON } from "../../../theme/constantImages";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import ImageLoader from "../../../components/ImageLoader/imageloader";
import { fonts } from "../../../theme/Fonts";

const NotificationList = () => {
  const [notificationList, setNotificationList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const isFocused = useIsFocused();
  const { userData }: any = useContext(UserContext);
  const navigation: any = useNavigation();
  useEffect(() => {
    handleList();
  }, [isFocused]);

  async function handleList() {
    // setIsLoading(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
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

  function handleNotification({ item, index }: any) {
    return (
      <>
        <TouchableOpacity onPress={() => handleProfile(item)} style={[styles.mainNotificationContain, { backgroundColor: item?.attributes?.read ? '#FBF9F1' : '#F5F3E7' }]}>
          <View style={styles.notificationContainer}>
            <View style={[styles.notificationContainer, { flex: 5.5 }]}>
              <ImageLoader mainImageStyle={styles.userProfileStyle} source={{ uri: item?.attributes?.notification_sender_profile_picture_url }} />
             <View>
             <Text numberOfLines={1} style={[styles.notificationDecrptn,{fontFamily:fonts.heavy}]}>{item?.attributes?.sender_username}</Text>
             <Text numberOfLines={2} style={styles.notificationDecrptn}>{item?.attributes?.message}</Text>
             </View>
            </View>
            <View style={{ flex: 0.5 }}>
              {/* <Image style={styles.menuIconStyle} source={NOTIFICATION_MENU_ICON} /> */}
            </View>
          </View>
        </TouchableOpacity>
        <Image style={styles.borderStyles} source={LINE_IMAGE} />
      </>
    )
  }

  async function handleProfile(item: any) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('PUT', apiEndPoints.READ_UNREADNOTIFICATION + item?.id + '/mark_read', null, header);
        if (res.status == 200) {
          const contentData = item;
          contentData.id = item?.attributes.notify_from_id;
          navigation.navigate("OtherUserProfile", { data: contentData })
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }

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
