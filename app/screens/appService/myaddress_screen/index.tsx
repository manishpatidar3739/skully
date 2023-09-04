
import React, { useState } from "react";
import { Image, Text, View } from 'react-native';
import MyAddressScreenView from "./components/myaddress_screen";
import { useNavigation } from "@react-navigation/native";
import styles from "./components/styles";
import { verticalScale } from "../../../utils/scale";
import { MENU_ICON } from "../../../theme/constantImages";

const MyAddressScreen = () => {
  const navigation: any = useNavigation();

  function handlebackButton() {
    navigation.goBack(null);
  };

  function handleAddressItem() {
    return (
      <View style={styles.listMainContainer}>
        <View style={styles.nameContainer}>
          <Text style={styles.nameTextStyle}>Rahul signh rajput</Text>
          <Image style={styles.menuIconStyle} source={MENU_ICON} />
        </View>
        <View style={{ paddingTop: verticalScale(5) }}>
          <Text style={styles.dateGreyTextStyle}>2, Park St, Jaya Nagar, Ayappakkam</Text>
          <Text style={styles.dateGreyTextStyle}>Chennai  • 600056  • Tamil Nadu</Text>
          <Text style={styles.dateGreyTextStyle}>India</Text>
          <Text style={styles.dateGreyTextStyle}>+91-99XXXXXXX00</Text>
        </View>
      </View>
    )
  }
  function handleAddAddress() {
    navigation.navigate("AddNewAddress")
  }
  return (
    <View style={{ flex: 1 }}>
      <MyAddressScreenView
        handlebackButton={handlebackButton}
        handleAddressItem={handleAddressItem}
        handleAddAddress={handleAddAddress}
      />
    </View>
  );
};
export default MyAddressScreen;