import React from "react";
import { Image, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { colors } from "../../../../theme/colors";
import { ABOUT_ICON, ACCOUNT_SETTING_ICON, LOGOUT_SETTING_ICON, FEEDBACK_SETTING_ICON, HELP_SETTING_ICON, INVITE_FRIENDS_ICON, NOTIFICATION_SETTING_ICON, PAYMENTS_SETTING_ICON, RIGHT_ARROW_SETTING_ICON, SETTING_BACK_ICON } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";
import Button from "../../../../components/Button";
import { DimensionsScale } from "../../../../theme/Dimensions";

const SettingScreenView = (props: any) => {
  const navigation: any = useNavigation();
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle} />
      <View style={styles.secondContainer}>
        <View style={{ flexDirection: 'row', paddingHorizontal: verticalScale(20), alignItems: 'center', paddingVertical: verticalScale(20) }}>
          <View style={{ flex: 5.6, alignItems: 'center' }}>
            <Text style={{ color: colors.commonWhiteColor, fontFamily: fonts.heavy, fontSize: verticalScale(20) }}>{strings.settingLabel}</Text>
          </View>
          <View style={{ flex: 0.4 }}>
            <Image resizeMode="contain" style={{ width: verticalScale(28), height: verticalScale(28) }} source={SETTING_BACK_ICON} />
          </View>
        </View>

        <View style={{ flex: 5 }}>
          <View style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={ACCOUNT_SETTING_ICON} />
              <Text style={styles.optionTextStyle}>{strings.accountLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </View>
          <View style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={NOTIFICATION_SETTING_ICON} />
              <Text style={styles.optionTextStyle}>{strings.notificationLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </View>
          <View style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={INVITE_FRIENDS_ICON} />
              <Text style={styles.optionTextStyle}>{strings.inviteFrndsLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </View>
          <View style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={HELP_SETTING_ICON} />
              <Text style={styles.optionTextStyle}>{strings.helpLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </View>
          <View style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={ABOUT_ICON} />
              <Text style={styles.optionTextStyle}>{strings.aboutLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </View>
          <View style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={PAYMENTS_SETTING_ICON} />
              <Text style={styles.optionTextStyle}>{strings.paymentsLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </View>
          <View style={styles.optionContainer}>
            <View style={styles.optionFirstContainer}>
              <Image style={styles.optionImage} source={FEEDBACK_SETTING_ICON} />
              <Text style={styles.optionTextStyle}>{strings.feedbackLabel}</Text>
            </View>
            <View style={styles.optionSecondContain}>
              <Image style={styles.optionImage} source={RIGHT_ARROW_SETTING_ICON} />
            </View>
          </View>
        </View>
        <View style={{ flex: 1 }}>
          <Button
            buttonText={strings.logoutLabel}
            buttonType={'secondary'}
            leftBtnImage={props.loading ? false : true}
            loading={props.loading}
            leftIconImage={LOGOUT_SETTING_ICON}
            onPress={props.handleLogout}
            style={{ width: DimensionsScale.width / 1.9, alignSelf: 'center' }}
          />
        </View>


      </View>
    </View>
  );
};
export default SettingScreenView;
