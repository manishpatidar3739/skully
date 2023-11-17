import React from "react";
import { GestureResponderEvent, Image, Text, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { colors } from "../../../../theme/colors";
import { ABOUT_ICON, ACCOUNT_SETTING_ICON, LOGOUT_SETTING_ICON, FEEDBACK_SETTING_ICON, HELP_SETTING_ICON, INVITE_FRIENDS_ICON, NOTIFICATION_SETTING_ICON, PAYMENTS_SETTING_ICON, RIGHT_ARROW_SETTING_ICON, SETTING_BACK_ICON, BACK_ICON, SELLER_POLCIY_ICON, LOGIN_ICON } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";
import Button from "../../../../components/Button";
import { DimensionsScale } from "../../../../theme/Dimensions";
import { useAuth } from "../../../../contexts/Auth";

interface settingScreenInterface {
  handlelogin: ((event: GestureResponderEvent) => void) | undefined;
  handleSellerPolicy: ((event: GestureResponderEvent) => void) | undefined;
  handleAppFeedback: ((event: GestureResponderEvent) => void) | undefined;
  handleAboutUs: ((event: GestureResponderEvent) => void) | undefined;
  handleHelpScreen: ((event: GestureResponderEvent) => void) | undefined;
  handleInviteFrnds: ((event: GestureResponderEvent) => void) | undefined;
  handleBack: ((event: GestureResponderEvent) => void) | undefined;
  handleAccount: ((event: GestureResponderEvent) => void) | undefined;
  handleNotification: ((event: GestureResponderEvent) => void) | undefined;
  loading: any;
  handleLogout: ((event: GestureResponderEvent) => void) | undefined;
}
const SettingScreenView = (props: settingScreenInterface) => {
  const navigation: any = useNavigation();
  const { authData } = useAuth();
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle} />
      <View style={styles.secondContainer}>
        <View style={{ flexDirection: 'row', paddingHorizontal: verticalScale(20), alignItems: 'center', paddingVertical: verticalScale(20) }}>
          <TouchableOpacity onPress={props.handleBack} style={{ flex: 2.2 }}>
            <Image resizeMode="contain" style={{ width: verticalScale(28), height: verticalScale(28) }} source={BACK_ICON} />
          </TouchableOpacity>
          <View style={{ flex: 3.8 }}>
            <Text style={{ color: colors.commonWhiteColor, fontFamily: fonts.heavy, fontSize: verticalScale(20) }}>{strings.settingLabel}</Text>
          </View>
        </View>

        <View style={{ flex: 5 }}>
          {authData && <TouchableOpacity onPress={props.handleAccount} style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={ACCOUNT_SETTING_ICON} />
              <Text style={styles.optionTextStyle}>{strings.accountLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </TouchableOpacity>}
          {authData && <TouchableOpacity onPress={props.handleNotification} style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={NOTIFICATION_SETTING_ICON} />
              <Text style={styles.optionTextStyle}>{strings.notificationLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </TouchableOpacity>}
          {/* {authData && <TouchableOpacity onPress={props.handleInviteFrnds} style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={INVITE_FRIENDS_ICON} />
              <Text style={styles.optionTextStyle}>{strings.inviteFriendsLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </TouchableOpacity>} */}
          {authData && <TouchableOpacity onPress={props.handleSellerPolicy} style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={SELLER_POLCIY_ICON} />
              <Text style={styles.optionTextStyle}>{strings.sellerPolicyLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </TouchableOpacity>}
          <TouchableOpacity onPress={props.handleHelpScreen} style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={HELP_SETTING_ICON} />
              <Text style={styles.optionTextStyle}>{strings.helpLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={props.handleAboutUs} style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={ABOUT_ICON} />
              <Text style={styles.optionTextStyle}>{strings.aboutLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </TouchableOpacity>
         {!authData && <TouchableOpacity onPress={props.handlelogin} style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={[styles.optionImage,{tintColor:colors.commonWhiteColor}]} source={LOGIN_ICON} />
              <Text style={styles.optionTextStyle}>{'Login'}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </TouchableOpacity>}
          {/* <View style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={PAYMENTS_SETTING_ICON} />
              <Text style={styles.optionTextStyle}>{strings.paymentsLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </View> */}
          {authData && <TouchableOpacity onPress={props.handleAppFeedback} style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={FEEDBACK_SETTING_ICON} />
              <Text style={styles.optionTextStyle}>{strings.feedbackLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </TouchableOpacity>}
        </View>
        <View style={{ flex: 1 }}>
          {authData && <Button
            buttonText={strings.logoutLabel}
            buttonType={'secondary'}
            leftBtnImage={props.loading ? false : true}
            loading={props.loading}
            leftIconImage={LOGOUT_SETTING_ICON}
            onPress={props.handleLogout}
            style={{ width: DimensionsScale.width / 2.4, alignSelf: 'center', paddingVertical: verticalScale(11) }}
          />}
        </View>


      </View>
    </View>
  );
};
export default SettingScreenView;
