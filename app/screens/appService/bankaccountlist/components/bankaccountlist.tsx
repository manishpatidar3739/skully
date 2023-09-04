
import React from "react";
import { TouchableOpacity, Text, View, Image, FlatList, ImageBackground, TouchableWithoutFeedback } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Header from "../../../../components/Header";
import { ADD_ADDRESS_ICON, BACK_ICON, BANK_CARD_ICON } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";

const BankAccountList = (props: any) => {
  return (
    <TouchableWithoutFeedback onPress={() => props.setMenuModal(false)} style={styles.mainContainer} >
     <View style={styles.mainContainer}>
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
            <Text style={styles.headerMainText}>{strings.bankAccountLabel}</Text>
          </View>
        </View>
        <View style={{ flex: 1, width: '100%' }}>
          <View style={{ flex: 3 }}>
            <FlatList
              data={[1, 2, 3]}
              renderItem={props.handleAddressItem}
              contentContainerStyle={{ marginTop: verticalScale(10) }}
            />
          </View>
          
          <View style={{ flex: 3, paddingTop: verticalScale(20) }}>
            <TouchableOpacity onPress={props.handleBankAccount} style={styles.addNewAddressView}>
              <ImageBackground resizeMode="contain" style={styles.imageBackGroundStyle} source={ADD_ADDRESS_ICON} >
                <Image resizeMode="contain" style={styles.addAddressImageStyle} source={BANK_CARD_ICON} />
              </ImageBackground>
              <View>
              <Text style={styles.addNewAddressText}>Add Bank Account</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
     </View>
    </TouchableWithoutFeedback>
  );
};

export default BankAccountList;
