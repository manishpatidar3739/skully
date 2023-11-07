import React from "react";
import { Image, Text, TouchableOpacity,Linking, View, KeyboardAvoidingView, Keyboard, Platform } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON, RIGHT_ARROW_ICON } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";
import { PRIVACY_POLICY, TERMS_OF_SERVICES } from "../../../../services/config";

const AboutUsScreen = () => {

  const handleTermsOfServices = (params:any) => {
    if (params == 1) {
      const url = TERMS_OF_SERVICES; // Replace with your desired URL
      Linking.openURL(url)
        .then(() => {
          // Link opened successfully
        })
        .catch((error:any) => {
          console.error('Failed to open link: ', error);
        });
    } else {
      const url = PRIVACY_POLICY; // Replace with your desired URL
      Linking.openURL(url)
        .then(() => {
          // Link opened successfully
        })
        .catch((error) => {
          console.error('Failed to open link: ', error);
        });
    }
  };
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
              HeaderText={strings.aboutLabel}
              leftImg={BACK_ICON}
              isGoBack={true}
            />
          </View>
          <View style={styles.secondContainer}>
            <TouchableOpacity   onPress={() => handleTermsOfServices(2)} style={styles.optionConatiner}>
              <Text style={styles.pushnotificationText}>{strings.privacyPolicyLabel}</Text>
                <Image resizeMode="contain" style={styles.rightArrowStyle} source={RIGHT_ARROW_ICON} />
            </TouchableOpacity>
            <TouchableOpacity  onPress={() => handleTermsOfServices(1)}  style={styles.optionConatiner}>
              <Text style={styles.pushnotificationText}>{strings.termsOfService}</Text>
                <Image resizeMode="contain" style={styles.rightArrowStyle} source={RIGHT_ARROW_ICON} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableOpacity>
  );
};
export default AboutUsScreen;
