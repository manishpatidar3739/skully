
import React from "react";
import { Keyboard, TouchableOpacity, Text, View, Image, TextInput } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Button from "../../../../components/Button";
import Header from "../../../../components/Header";
import { BACK_ICON } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { fonts } from "../../../../theme/Fonts";
import { colors } from "../../../../theme/colors";

const SellerPolicyScreen = (props: any) => {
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
            <Text style={styles.headerMainText}>{strings.sellerPolicyLabel}</Text>
          </View>
        </View>
        <View style={{ width: '100%' }}>
          <RNTextInput
            mainContainerInput={styles.mainInputContainer}
            editable={true}
            value={props.sellerPolicy}
            onChangeText={props.handleChangePolicy}
            textInputContainer={{}}
            style={{
              fontFamily: fonts.light,
              paddingRight: verticalScale(10),
              color:colors.blackCommonColor
            }}
            multiline={true}
            placeholder="Please share your store policies and guidelines for buyers"
            keyboardType="default"
            notValidWithFormik={true}
          />

          <View style={styles.mobileMainContainer}>
            <Text style={styles.mobileNumberlabel}>{'Shipping Price'}</Text>
            <View style={[styles.mainMobileContain, { borderColor: colors.commonWhiteColor }]}>
              <View style={styles.mobileCodeView}>
                <Text style={styles.countryCodeText}>{'$'}</Text>
              </View>
              <View style={[styles.mobileContainLineView, { backgroundColor: colors.commonWhiteColor }]} />
              <View style={styles.textInputMobileView}>
                <TextInput
                  editable={true}
                  placeholder="00:00"
                  autoCapitalize="none"
                  keyboardType="decimal-pad"
                  value={props.shippingPrice}
                  onChangeText={props.handleShippingPrice}
                  style={styles.mobileNumberTextInput}
                  placeholderTextColor={colors.commonWhiteColor}
                  selectionColor={colors.commonWhiteColor}
                />
              </View>
            </View>
          </View>

          <Button
            buttonText={strings.saveLabel}
            loading={props.sellerPolicy || props.shippingPrice ? false : true}
            isButtonDisabled={props.sellerPolicy|| props.shippingPrice ? false : true}
            onPress={props.handleSavePolicy}
            style={{ marginTop: verticalScale(20) }}
          />
        </View>

      </View>
    </TouchableOpacity >
  );
};

export default SellerPolicyScreen;
