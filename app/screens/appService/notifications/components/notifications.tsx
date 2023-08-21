import React from "react";
import { Image, Text, TouchableOpacity, View, KeyboardAvoidingView, Keyboard, Platform, GestureResponderEvent } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON, NOTIFICATION_TOGGLE, NOTIFICATION_TOGGLE_DISABLE } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";

interface notificationInterface {
  handleEnableNotification: ((event: GestureResponderEvent) => void) | undefined;
  toggleNotification: any;
}
const Notifications = (props: notificationInterface) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.mainContainer}
      onPress={() => Keyboard.dismiss()}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? "padding" : undefined}
        style={[styles.mainContainer]}
      >
        <View style={styles.mainContainer}>
          <View style={styles.headerContainer}>
            <Header
              HeaderText={strings.notificationsLabel}
              leftImg={BACK_ICON}
              isGoBack={true}
            />
          </View>
          <View style={styles.secondContainer}>
            <View style={{ flexDirection: 'row', paddingTop: verticalScale(20), justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: verticalScale(20) }}>
              <Text style={styles.pushnotificationText}>{strings.pushNotifications}</Text>
              <TouchableOpacity onPress={props.handleEnableNotification}>
                <Image resizeMode="contain" style={{ width: verticalScale(45), height: verticalScale(45) }} source={props.toggleNotification ? NOTIFICATION_TOGGLE_DISABLE : NOTIFICATION_TOGGLE} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableOpacity>
  );
};
export default Notifications;
