
import React, { useContext, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from 'react-native';
import MyAddressScreenView from "./components/myaddress_screen";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import styles from "./components/styles";
import { verticalScale } from "../../../utils/scale";
import { UN_CHECK_IMAGE, MENU_ICON, CHECK_IMAGE, LINE_IMAGE } from "../../../theme/constantImages";
import Modal from "react-native-modal";
import { colors } from "../../../theme/colors";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";

const MyAddressScreen = (props: any) => {
  const navigation: any = useNavigation();
  const [addressList, setAddressList] = useState([])
  const { userData }: any = useContext(UserContext);
  const [selectedIndexAddress, setSelectedIndexAddress] = useState();
  const [selectedIndex, setSelectedIndex] = useState<any>()
  const [menuModal, setMenuModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedAddressID, setSelectedAddressID] = useState();
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>({
    item: null,
    index: null
  });
  const isFocused = useIsFocused();

  useEffect(() => {
    handleList()
    setIsLoading(true);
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
        const res = await apiCall('GET', apiEndPoints.CREATE_SHIPPING_ADDRESS, null, header);
        if (res.status == 200) {
          setIsLoading(false)
          setAddressList(res?.data?.data)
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

  async function handleSelectAddress(item: any, index: any) {
    setSelectedItem({
      item: item,
      index: index
    })
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      let data = {
        "default": true,
      }
      try {
        let res = await apiCall('PUT', apiEndPoints.CREATE_SHIPPING_ADDRESS + '/' + item?.id, data, header);
        if (res.status == 200) {
          handleList()
        };
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleSelectMenu(item: any, index: any) {
    setMenuModal(true);
    setSelectedItem({
      item: item,
      index: index
    });
    setSelectedIndex(index)
  };

  async function handleDeliverHere() {
    // navigation.navigate("Checkout",{ data: selectedItem })
  };
  async function handleRemove() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('DELETE', apiEndPoints.REMOVE_CHECKOUT_ADDRESS + selectedItem?.item?.id, null, header);
        if (res.status == 200) {
          setMenuModal(false)
          handleList()
          showCustomAlertMessage('Success', 'Address Deleted Successfully', 'success');
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleAddressItem({ item, index }: any) {
    return (
      <View style={styles.listMainContainer}>
        <View style={styles.nameContainer}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={() => handleSelectAddress(item, index)}>
              <Image style={{ height: verticalScale(25), width: verticalScale(25), right: 5 }} source={item?.attributes?.default ? CHECK_IMAGE : UN_CHECK_IMAGE} />
            </TouchableOpacity>
            <Text numberOfLines={1} style={styles.nameTextStyle}>{item?.attributes?.fullname}</Text>
          </View>
          <TouchableOpacity onPress={() => handleSelectMenu(item, index)}>
            <Image style={styles.menuIconStyle} source={MENU_ICON} />
          </TouchableOpacity>
        </View>
        <View style={{ paddingTop: verticalScale(5), paddingLeft: verticalScale(30) }}>
          <Text numberOfLines={2} style={[styles.dateGreyTextStyle, { width: '60%' }]}>{item?.attributes?.line1}</Text>
        {item?.attributes?.line2 && <Text numberOfLines={2} style={[styles.dateGreyTextStyle, { width: '60%' }]}>{item?.attributes?.line2}</Text>}
          <Text style={styles.dateGreyTextStyle}>{item?.attributes?.city}  • {item?.attributes?.pincode}  • {item?.attributes?.state}</Text>
          <Text style={styles.dateGreyTextStyle}>{item?.country}</Text>
          <Text style={styles.dateGreyTextStyle}>{item?.attributes?.phone_number}</Text>
        </View>
      </View>
    )
  };
  function handleAddAddress() {
    navigation.navigate("AddNewAddress", { navType: 'CreateNewAddress' })
  };

  function handleEdit() {
    setMenuModal(false)
    navigation.navigate("AddNewAddress", { data: selectedItem?.item })
  };

  return (
    <View style={{ flex: 1 }}>
      <MyAddressScreenView
        handlebackButton={handlebackButton}
        isLoading={isLoading}
        loading={loading}
        addressList={addressList}
        handleAddressItem={handleAddressItem}
        handleAddAddress={handleAddAddress}
        setMenuModal={setMenuModal}
        handleDeliverHere={handleDeliverHere}
      />
      <Modal
        isVisible={menuModal}
        style={{ justifyContent: 'flex-end', bottom: verticalScale(20) }}
        onBackdropPress={() => setMenuModal(false)}
      >
        <View style={styles.modalMainContainer}>
          <TouchableOpacity onPress={() => handleEdit()} style={styles.menuOptionItem}>
            <Text style={styles.menuOptionText}>Edit</Text>
          </TouchableOpacity>
          <Image style={{ tintColor: colors.blackCommonColor, height: 1 }} source={LINE_IMAGE} />
          {selectedIndexAddress === selectedItem?.index ? null : <TouchableOpacity onPress={() => handleRemove()} style={styles.menuOptionItem}>
            <Text style={styles.menuOptionText}>Remove</Text>
          </TouchableOpacity>}
        </View>
      </Modal>
    </View>
  );
};
export default MyAddressScreen;