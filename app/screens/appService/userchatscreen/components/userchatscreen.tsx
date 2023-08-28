import React from "react";
import { GestureResponderEvent, Image, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";
import { verticalScale } from "../../../../utils/scale";
import { BACK_ICON, NOTIFICATION_MENU_ICON, USER_ICON } from "../../../../theme/constantImages";
import { fonts } from "../../../../theme/Fonts";
import { colors } from "../../../../theme/colors";
import ChatComponent from "../../../../components/ChatComponent/ChatComponent";

interface UserChatScreenViewInterface {
  handleBack: ((event: GestureResponderEvent) => void) | undefined;
}

const UserChatScreenView = (props: UserChatScreenViewInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>

        <View style={{
          alignItems: 'center',
          flexDirection: 'row',
          width: '100%',
          backgroundColor: colors.primaryThemeGradient
        }}>

          <View style={{ flex: 5.5, flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={props.handleBack}
            >
              <Image
                source={BACK_ICON}
                style={{
                  width: verticalScale(24),
                  height: verticalScale(24),
                }}
                resizeMode={'contain'}
              />
            </TouchableOpacity>

            <View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image style={{
                  width: verticalScale(40),
                  height: verticalScale(40),
                  marginLeft: verticalScale(20),
                  borderRadius: verticalScale(30)
                }} source={USER_ICON} />
                <View style={{ paddingLeft: verticalScale(10) }}>
                  <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(16) }}>Mohit Soni</Text>
                  <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(12) }}>Last active time</Text>
                </View>

              </View>

            </View>
          </View>
          <TouchableOpacity style={{ flex: 0.5 }} >
            <Image
              source={NOTIFICATION_MENU_ICON}
              style={{
                width: verticalScale(24),
                height: verticalScale(24),
              }}
              resizeMode={'contain'}
            />
          </TouchableOpacity>

        </View>



      </View>
      <View style={styles.secondContainer}>
        <ChatComponent />
      </View>
    </View>
  );
};
export default UserChatScreenView;
