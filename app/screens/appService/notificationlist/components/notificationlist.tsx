import React from "react";
import { TouchableOpacity, Text, View, KeyboardAvoidingView, Keyboard, Platform, FlatList, ListRenderItem } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import { DimensionsScale } from "../../../../theme/Dimensions";
import { fonts } from "../../../../theme/Fonts";

interface notificationListInterface {
  notificationList: readonly any[] | null | undefined;
  isLoading: any;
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

            {props?.isLoading ?
              <FlatList
                data={[{}, {}, {}, {}, {}]}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                renderItem={() => {
                  return (
                    <SkeletonPlaceholder borderRadius={4}>
                      <View style={styles.skeletonStyle} />
                    </SkeletonPlaceholder>
                  )
                }}
              />
              :
              <FlatList
                data={props.notificationList}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                renderItem={props.handleNotification}
                ListEmptyComponent={() => {
                  return (
                    <View style={{ height: verticalScale(110),alignItems:'center',justifyContent:'center' }}>
                      <Text style={{ fontFamily: fonts.heavy,textAlign:'center', fontSize: verticalScale(16), color: colors.blackCommonColor }}>Notification listing not available</Text>
                    </View>
                  )
                }}
              />}
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableOpacity>
  );
};
export default NotificationList;
