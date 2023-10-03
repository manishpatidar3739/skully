
import React from "react";
import { Keyboard, Platform, Text, Image, TouchableOpacity, View, KeyboardAvoidingView, FlatList, ListRenderItem, GestureResponderEvent } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import Header from "../../../../components/Header";
import { BACK_ICON } from "../../../../theme/constantImages";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";

interface SelectHatViewInterface {
  handleSelectHatBack: ((event: GestureResponderEvent) => void) | undefined;
  interestList: readonly any[] | null | undefined;
  handleRenderItem: ListRenderItem<any> | null | undefined;
  handleContinue: ((event: GestureResponderEvent) => void) | undefined;
  loading: boolean | undefined;

}
const SelectHatView = (props: SelectHatViewInterface) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.welcomeScreen}
      onPress={() => Keyboard.dismiss()}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? "padding" : undefined}
        style={[styles.welcomeScreen]}
      >
        <View style={styles.welcomeScreen}>
          <View style={styles.headerContainer}>
            <Header
              HeaderText={''}
              leftImg={false} />
          </View>
          <View style={styles.secondContainer}>
            <View style={styles.scrollContainer} onStartShouldSetResponder={() => true}>
              <View style={styles.backIconContainer}>
                <View style={styles.selectHatBackView}>
                  <TouchableOpacity onPress={props.handleSelectHatBack}>
                    <Image style={styles.backIconStyle} source={BACK_ICON} />
                  </TouchableOpacity>
                </View>
                <View
                  style={styles.selectHatView}>
                  <Text style={styles.headerMainText}>{strings.selectHatLabel}</Text>
                </View>
              </View>
              <View>
                <Text style={{ color: colors.commonWhiteColor, fontSize: verticalScale(13), fontFamily: fonts.normal, textAlign: 'center' }}> Simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's</Text>
              </View>
              <View style={styles.selectHatGridStyle}>
                <FlatList
                  numColumns={2}
                  data={props.interestList}
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(_item, index) => `_key${index.toString()}`}
                  renderItem={props.handleRenderItem}
                  columnWrapperStyle={{
                    justifyContent: "space-between",
                  }}
                />
              </View>
              <View style={styles.continueButtonStyle}>
                <Button
                  buttonText={strings.continue}
                  onPress={props.handleContinue}
                  loading={props.loading}
                  buttonLabelStyle={{ fontSize: verticalScale(13) }}
                />
              </View>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableOpacity>
  );
};

export default SelectHatView;
