import React from "react";
import { TouchableOpacity, View, KeyboardAvoidingView, Keyboard, Platform, FlatList, ListRenderItem } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";

interface notificationListInterface{
  notificationList: readonly any[] | null | undefined;
  handleNotification: ListRenderItem<any> | null | undefined;
}
const NotificationList = (props: notificationListInterface) => {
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
            <FlatList
              data={props.notificationList}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              renderItem={props.handleNotification}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableOpacity>
  );
};
export default NotificationList;
