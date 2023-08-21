import React from "react";
import { Image, Text, TouchableOpacity, View, KeyboardAvoidingView, Keyboard, Platform } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";

const VerifyAccount = () => {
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
              HeaderText={strings.verifyMyAccount}
              leftImg={BACK_ICON}
              isGoBack={true}
            />
          </View>
          <View style={styles.secondContainer}>
            <Text style={styles.verifyDescriptnText}>{strings.verifyAccountDescripton}</Text>
            <Text style={[styles.resendEmail]}>{strings.resendEmailLabel}</Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableOpacity>
  );
};
export default VerifyAccount;
