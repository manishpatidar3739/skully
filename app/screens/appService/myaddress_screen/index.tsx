
import React, { useState } from "react";
import { Image, Text, TouchableOpacity, View } from 'react-native';
import MyAddressScreenView from "./components/myaddress_screen";
import { useNavigation } from "@react-navigation/native";
import styles from "./components/styles";
import { verticalScale } from "../../../utils/scale";
import { UN_CHECK_IMAGE, MENU_ICON, CHECK_IMAGE } from "../../../theme/constantImages";

const MyAddressScreen = () => {
  const navigation: any = useNavigation();
  const [addressList, setAddressList] = useState([1, 2])
  const [selectedAddress, setSelectedAddress] = useState(0)
  const [menuModal, setMenuModal] = useState(false);

  function handlebackButton() {
    navigation.goBack(null);
  };

  function handleSelectAddress(index: any) {
    setSelectedAddress(index)
  };
  function handleSelectedMenu(index: any) {
    setSelectedAddress(index)
    setMenuModal(true);
  };
  
  function handleAddressItem({ item, index }: any) {
    return (
      <View style={styles.listMainContainer}>
        <View style={styles.nameContainer}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={() => handleSelectAddress(index)}>
              <Image style={{ height: verticalScale(25), width: verticalScale(25), right: 5 }} source={selectedAddress === index ? CHECK_IMAGE : UN_CHECK_IMAGE} />
            </TouchableOpacity>
            <Text style={styles.nameTextStyle}>Rahul signh rajput</Text>
          </View>
          <TouchableOpacity>
            <Image style={styles.menuIconStyle} source={MENU_ICON} />
          </TouchableOpacity>
          {menuModal && selectedAddress === index &&
            <View style={styles.mainMenuModalView}>
              <View style={styles.menuOptionItem}>
                <Text style={styles.menuOptionText}>Edit</Text>
              </View>
              <View style={styles.menuOptionItem}>
                <Text style={styles.menuOptionText}>Remove</Text>
              </View>
            </View>}
        </View>
        <View style={{ paddingTop: verticalScale(5), paddingLeft: verticalScale(30) }}>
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
        addressList={addressList}
        handleAddressItem={handleAddressItem}
        handleAddAddress={handleAddAddress}
        setMenuModal={setMenuModal}
      />
    </View>
  );
};
export default MyAddressScreen;