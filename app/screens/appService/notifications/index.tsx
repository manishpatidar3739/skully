import React, { useState } from "react";
import { View } from "react-native";
import NotificationsView from "./components/notifications";

const Notifications = () => {
  const [toggleNotification, setToggleNotification] = useState(false);
  
  function handleEnableNotification() {
    setToggleNotification(!toggleNotification)
  };
  return (
    <View style={{ flex: 1 }}>
      <NotificationsView
        handleEnableNotification={handleEnableNotification}
        toggleNotification={toggleNotification}
      />
    </View>
  );
};
export default Notifications;
