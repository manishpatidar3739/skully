import React from "react";
import { Image, Text, TouchableOpacity,Linking, View, KeyboardAvoidingView, Keyboard, Platform } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON, RIGHT_ARROW_ICON } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";
import { CONTACT_US } from "../../../../services/config";

const Helpscreen = (props:any) => {
  function handleContactUs() {
    const url = CONTACT_US; // Replace with your desired URL
    Linking.openURL(url)
      .then(() => {
        // Link opened successfully
      })
      .catch((error:any) => {
        console.error('Failed to open link: ', error);
      });
  }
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
              HeaderText={strings.helpLabel}
              leftImg={BACK_ICON}
              isGoBack={true}
            />
          </View>
          <View style={styles.secondContainer}>
            <TouchableOpacity onPress={props.handleReportProblem} style={styles.optionConatiner}>
              <Text style={styles.pushnotificationText}>{strings.reportProblemLabel}</Text>
                <Image resizeMode="contain" style={styles.rightArrowStyle} source={RIGHT_ARROW_ICON} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleContactUs()} style={styles.optionConatiner}>
              <Text style={styles.pushnotificationText}>{strings.contactUsText}</Text>
                <Image resizeMode="contain" style={styles.rightArrowStyle} source={RIGHT_ARROW_ICON} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableOpacity>
  );
};
export default Helpscreen;
