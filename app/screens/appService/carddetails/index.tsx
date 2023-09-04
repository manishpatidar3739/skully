
import React, { useState } from "react";
import { Image, Platform, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import CardDetailsScreenView from "./components/carddetails";
import { useNavigation } from "@react-navigation/native";
import styles from "./components/styles";
import { BANL_CARD_IMAGE, MENU_DOT_CARD } from "../../../theme/constantImages";
import Modal from "react-native-modal";
import { colors } from "../../../theme/colors";
import { verticalScale } from "../../../utils/scale";
import { fonts } from "../../../theme/Fonts";

const CardDetailsScreen = () => {
  const [selectedIndex, setSelectedIndex] = useState(false);
  const [menuModal, setMenuModal] = useState(false);
  const navigation: any = useNavigation();

  function handlebackButton() {
    navigation.goBack(null);
  };

  function handleBankItemModal(index: any) {
    setSelectedIndex(index);
    setMenuModal(true);
  }
  function handleAddressItem({ item, index }: any) {
    return (
      <View style={styles.listMainContainer}>
        <View style={{ flex: 1.4 }}>
          <View style={styles.bankCardView}>
            <Image style={styles.bankCardImage} source={BANL_CARD_IMAGE} />
          </View>
        </View>
        <View style={{ flex: 4.4 }}>
          <Text style={styles.nameTextStyle}>Citi Bank</Text>
          <Text style={styles.dateGreyTextStyle}>XXXXXX8566</Text>
          <Text style={styles.dateGreyTextStyle}>06/29</Text>
        </View>
        <View style={styles.bankMenuIconView}>
          {menuModal && selectedIndex === index && <View style={styles.mainMenuModalView}>
            <View style={styles.menuOptionItem}>
              <Text style={styles.menuOptionText}>Delete Card</Text>
            </View>
            <View style={styles.menuOptionItem}>
              <Text style={styles.menuOptionText}>Other Option</Text>
            </View>

          </View>
          }
          <TouchableOpacity onPress={() => handleBankItemModal(index)}>
            <Image style={styles.menuIconStyle} source={MENU_DOT_CARD} />
          </TouchableOpacity>
        </View>
      </View>
    )
  };

  function handleAddAddress() {
    navigation.navigate("AddCardScreen")
  }
  return (
    <View style={{ flex: 1 }}>
      <CardDetailsScreenView
        handlebackButton={handlebackButton}
        handleAddressItem={handleAddressItem}
        setMenuModal={setMenuModal}
        handleAddAddress={handleAddAddress}
      />
    </View>
  );
};
export default CardDetailsScreen;