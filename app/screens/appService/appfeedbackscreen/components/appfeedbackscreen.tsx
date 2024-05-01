
import React from "react";
import { Keyboard, TouchableOpacity, Text, View, Image } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import Header from "../../../../components/Header";
import { BACK_ICON } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { fonts } from "../../../../theme/Fonts";

const AppfeedBackScreen = (props: any) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.signUpContain}
      onPress={() => Keyboard.dismiss()}
    >
      <View style={styles.headerContainer}>
        <Header
          HeaderText={''}
          leftImg={false}
        />
      </View>
      <View style={styles.secondContainer}>
        <View style={styles.backIconContainer}>
          <View style={styles.headerImageView}>
            <TouchableOpacity onPress={props.handlebackButton}>
              <Image style={styles.backIconStyle} source={BACK_ICON} />
            </TouchableOpacity>
          </View>
          <View style={styles.headerTextView}>
            <Text style={styles.headerMainText}>{strings.feedbackLabel}</Text>
          </View>
        </View>
        <View style={{ width: '100%' }}>
          <RNTextInput
            mainContainerInput={styles.mainInputContainer}
            editable={true}
            style={{
              fontFamily: fonts.light,
              paddingRight: verticalScale(10),
            }}
            multiline={true}
            placeholder="Share your thoughts, report issues, and suggest improvements with our in-app feedback feature."
            keyboardType="default"
            notValidWithFormik={true}
            value={props?.appFeedBackValue}
            onChangeText={(e) => props?.handleFeedbackChange(e)}
          />
          <Button
            buttonText={strings.sendLabel}
            loading={props?.appFeedBackValue ? false : true}
            isButtonDisabled={props?.appFeedBackValue ? false : true}
            onPress={props.handleAppFeedbackSubmit}
            style={{ marginTop: verticalScale(20) }}
          />
        </View>

      </View>
    </TouchableOpacity >
  );
};

export default AppfeedBackScreen;
