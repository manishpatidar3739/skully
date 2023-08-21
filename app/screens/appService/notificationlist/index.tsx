import React, { useState } from "react";
import { Image, Text, View } from "react-native";
import NotificationListView from "./components/notificationlist";
import styles from "./components/styles";
import { LINE_IMAGE, NOTIFICATION_MENU_ICON, USER_ICON } from "../../../theme/constantImages";

const NotificationList = () => {
  const [notificationList, setNotificationList] = useState([1, 2, 3])
  function handleNotification() {
    return (
      <View style={styles.mainNotificationContain}>
        <View style={styles.notificationContainer}>
          <View style={[styles.notificationContainer, { flex: 5.5 }]}>
            <Image style={styles.userProfileStyle} source={USER_ICON} />
            <Text style={styles.notificationDecrptn}>Mohit like your listing Mohit like your listing Mohit like your listing</Text>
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
        handleNotification={handleNotification}
      />
    </View>
  );
};
export default NotificationList;
