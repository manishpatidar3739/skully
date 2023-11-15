
import React, { useContext, useEffect, useState } from "react";
import { Alert, Image, Platform, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import CardDetailsScreenView from "./components/carddetails";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import styles from "./components/styles";
import { BANL_CARD_IMAGE, CHECK_IMAGE, MENU_DOT_CARD, UN_CHECKED_BOX, UN_CHECK_IMAGE } from "../../../theme/constantImages";
import Modal from "react-native-modal";
import { colors } from "../../../theme/colors";
import { verticalScale } from "../../../utils/scale";
import { fonts } from "../../../theme/Fonts";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";

const CardDetailsScreen = (props:any) => {
  const params = props?.route?.params;
  const [selectedIndex, setSelectedIndex] = useState(false);
  const [menuModal, setMenuModal] = useState(false);
  const [editCardModal, setEditCardModal] = useState(false);
  const [cardList, setCardList] = useState([]);
  const navigation: any = useNavigation();
  const [isLoading, setIsLoading] = useState(true);
  const isFocused = useIsFocused();
  const { userData }: any = useContext(UserContext);
  const [selectedItem, setSelectedItem] = useState<any>({
    item: null,
    index: null
  });
  
  useEffect(() => {
    handleList()
  }, [isFocused]);

  async function handleList() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.BANK_CARD_LIST_CREATE, null, header);
        if (res.status == 200) {
          setIsLoading(false)
          setCardList(res?.data?.data)
        }
      } catch (error: any) {
        setIsLoading(false)
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

  function handlebackButton() {
    navigation.goBack(null);
  };

  function handleBankItemModal(index: any) {
    setSelectedIndex(index);
    setMenuModal(true);
  };

  function formatLastFourDigits(number: any) {
    const numberAsString = number.toString();
    const lastFourDigits = numberAsString.slice(-4);
    const maskedNumber = "x".repeat(numberAsString.length - 4) + "-" + lastFourDigits;
    return maskedNumber;
  }

  async function handleDefaultCard(item:any,index:any) {
    setSelectedItem({
      item: item,
      index: index
    });
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      let data;
      if (params?.navType == "isPurchase") {
        data = {
          "bank_card": {
            "default_for_purchase": item?.attributes?.default_for_purchase ? false : true
          }
        };
      } else {
        data = {
          "bank_card": {
            "default_for_sell": item?.attributes?.default_for_sell ? false : true
          }
        };
      }
      try {
        let res = await apiCall('PUT', apiEndPoints.BANK_CARD_LIST_CREATE + '/' + item?.id, data, header);
        if (res?.data?.success === true) {
            handleList()
      } else {
          showCustomAlertMessage('Error', res?.data.errors[0], 'danger');
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleCardItem({ item, index }: any) {
    return (
      <View style={styles.listMainContainer}>
        <TouchableOpacity style={{ flex: 1, flexDirection: 'row' }} onPress={() => handleDefaultCard(item,index)}>
          <View style={{ flex: 0.7, flexDirection: 'row' }}>
            <TouchableOpacity>
              <Image style={{ height: verticalScale(25), width: verticalScale(25), right: 5,top:5 }} source={params?.navType == "isPurchase" ? item?.attributes?.default_for_purchase ? CHECK_IMAGE : UN_CHECKED_BOX : item?.attributes?.default_for_sell ? CHECK_IMAGE : UN_CHECKED_BOX} />
            </TouchableOpacity>
            {/* <View style={styles.bankCardView}>
            <Image style={styles.bankCardImage} source={BANL_CARD_IMAGE} />
          </View> */}
          </View>
          <View style={{ flex: 5.3 }}>
            <Text numberOfLines={1} style={styles.nameTextStyle}>{item?.attributes?.card_holder_name}</Text>
            <Text style={[styles.dateGreyTextStyle,{textTransform:'uppercase'}]}>{formatLastFourDigits(item?.attributes?.card_number)}</Text>
            <Text style={styles.dateGreyTextStyle}>{item?.attributes?.valid_thru}</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.bankMenuIconView}>
          <TouchableOpacity onPress={() => handleBankItemModal(index)}>
            <Image style={styles.menuIconStyle} source={MENU_DOT_CARD} />
          </TouchableOpacity>
         
        </View>
        {menuModal && selectedIndex === index &&
            <View style={styles.mainMenuModalView}>
              <TouchableOpacity  onPress={() => handleDeleteCard(item)} style={styles.menuOptionItem}>
                <Text style={styles.menuOptionText}>Delete Card</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleEditCard(item)} style={[styles.menuOptionItem]}>
                <Text style={styles.menuOptionText}>Edit Card</Text>
              </TouchableOpacity>
            </View>}
      </View>
    )
  };

  function handleEditCard(item: any) {
    setMenuModal(false);
    navigation.navigate("AddCardScreen", { data: item, navType: 'isEditCard' })
  };
  async function handleDeleteCard(item:any) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('DELETE', apiEndPoints.BANK_CARD_LIST_CREATE + '/' +  item?.id, null, header);
        if (res.status == 200) {
          setMenuModal(false)
          handleList()
          showCustomAlertMessage('Success', 'Card Deleted Successfully', 'success');
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleAddCard() {
    setMenuModal(false);
    navigation.navigate("AddCardScreen")
  };

  return (
    <View style={{ flex: 1 }}>
      <CardDetailsScreenView
        cardList={cardList}
        handlebackButton={handlebackButton}
        handleCardItem={handleCardItem}
        isLoading={isLoading}
        params={params}
        setMenuModal={setMenuModal}
        handleAddCard={handleAddCard}
      />


    </View>
  );
};
export default CardDetailsScreen;