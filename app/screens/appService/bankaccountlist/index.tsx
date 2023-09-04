
import React, { useState } from "react";
import { Image, Platform, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import BankAccountListView from "./components/bankaccountlist";
import { useNavigation } from "@react-navigation/native";
import styles from "./components/styles";
import { BANL_CARD_IMAGE, MENU_DOT_CARD } from "../../../theme/constantImages";

const BankAccountListScreen = () => {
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
          <Text style={styles.dateGreyTextStyle}>A/C - 4344XXXXXX566</Text>
          <Text style={styles.dateGreyTextStyle}>Saving Account</Text>
        </View>
        <View style={styles.bankMenuIconView}>
          {menuModal && selectedIndex === index && <View style={styles.mainMenuModalView}>
            <View style={styles.menuOptionItem}>
              <Text style={styles.menuOptionText}>Delete Bank</Text>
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

  function handleBankAccount() {
  }
  return (
    <View style={{ flex: 1 }}>
      <BankAccountListView
        handlebackButton={handlebackButton}
        handleAddressItem={handleAddressItem}
        setMenuModal={setMenuModal}
        handleBankAccount={handleBankAccount}
      />
    </View>
  );
};
export default BankAccountListScreen;