import React, { useContext, useEffect, useRef, useState } from "react";
import { Alert, Animated, FlatList, Image, ImageBackground, Text, TouchableOpacity, View } from "react-native";
import { LIKE_IMAGE, QUANTITY_DROPDOWN_ICON, UN_LIKE_IMAGE } from "../../../theme/constantImages";
import styles from "./component/styles";
import { verticalScale } from "../../../utils/scale";
import CheckoutScreen from "./component/checkout";
import { colors } from "../../../theme/colors";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { BASEURL } from "../../../services/config";
import QuantityDropdown from "../../../components/QuantityDropDown";
import { useStripe } from "@stripe/stripe-react-native";

const CheckoutScreenView = (props: any) => {
  const { userData }: any = useContext(UserContext);
  const params = props?.route?.params;
  const [hatArray, setHatArray] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const isFocused = useIsFocused();
  const [checkoutDetail, setCheckoutDetail] = useState<any>({});
  const [shippingAddress, setShippingAddress] = useState(null);
  const scrollX = new Animated.Value(0);
  const navigation: any = useNavigation();
  const flatListRef: any = useRef();
  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 50 });
  const onViewRef = React.useRef((viewableItems: any, changed: any) => {
    const currentIndex: any = viewableItems.changed.length > 0 && viewableItems.changed[0].index;
    if (currentIndex >= 0) {
      setCurrentIndex(currentIndex);
    }
  });

  useEffect(() => {
    handleCheckoutDetail();
  }, [isFocused])
  async function handleCheckoutDetail() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData.headers['access-token'],
        'client': userData.headers.client,
        'uid': userData.headers.uid
      }
      try {
        let res;
        if (params?.data?.id) {
          res = await apiCall('GET', apiEndPoints.CHECKOUT_DETAIL + params?.data?.id, null, header);
        } else {
          res = await apiCall('GET', apiEndPoints.CHECKOUT_DETAIL + checkoutDetail?.id, null, header);
        }
        if (res.status == 200) {
          setCheckoutDetail(res?.data?.data)
          setHatArray(res?.data?.data?.attributes?.cart_items)
          setShippingAddress(res?.data?.data?.attributes?.default_address)
          // setIsLoading(false)
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };


  const handleFvrt = (index: any, id: any, isLiked: any) => {
    const renderData = hatArray;
    let data: any = [...renderData];
    data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
    setHatArray(data);
    handleLikeDislike(id, isLiked)
  };

  async function handleLikeDislike(id: any, isLiked: any) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData.headers['access-token'],
        'client': userData.headers.client,
        'uid': userData.headers.uid
      }
      try {
        if (isLiked) {
          await apiCall('POST', apiEndPoints.LIKE_DISLIKE_HAT + `${id}` + "/like", null, header);
        } else {
          await apiCall('PUT', apiEndPoints.LIKE_DISLIKE_HAT + `${id}` + "/dislike", null, header);
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  // CHECKOUT_DETAIL
  function handleHatListRenderItem(item: any, index: any) {
    return (
      <View style={styles.listDataView}>
        <View style={styles.sliderContainer}>
          <ImageBackground imageStyle={{ borderRadius: verticalScale(8) }} style={[styles.mainListHatImageStyle]} source={{ uri: item?.attributes?.picture_url }} >
            <TouchableOpacity style={styles.touchlikeIconStyle} >
              <Image resizeMode="contain" style={styles.likeUnLikeImage} source={LIKE_IMAGE} />
            </TouchableOpacity>
            {item?.attributes?.is_liked ?
              <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleFvrt(index, item?.id, false)}>
                <Image resizeMode="contain" style={styles.likeUnLikeImage} source={LIKE_IMAGE} />
              </TouchableOpacity> :
              <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleFvrt(index, item?.id, true)}>
                <Image resizeMode="contain" style={styles.likeUnLikeImage} source={UN_LIKE_IMAGE} />
              </TouchableOpacity>}
          </ImageBackground>
          <View style={styles.contentSecondData}>
            <View style={{ paddingTop: verticalScale(10) }}>
              <Text numberOfLines={1} style={[styles.contentTitle, { width: '50%' }]}>{item?.attributes?.title}</Text>
              <Text numberOfLines={1} style={styles.contentDescription}>{item?.attributes?.description}</Text>
              <FlatList
                data={[
                  {
                    keyname: 'Size',
                    detail: item?.attributes?.hat_size_name,
                  },
                  {
                    keyname: 'Condition',
                    detail: item?.attributes?.hat_condition_name,
                  },
                  {
                    keyname: 'Style',
                    detail: item?.attributes?.hat_type_name,
                  },
                  {
                    keyname: 'Color',
                    detail: item?.attributes?.hat_color_name,
                  },
                ]}
                numColumns={2}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                columnWrapperStyle={{ alignItems: 'center', paddingTop: 2, justifyContent: 'space-between', paddingRight: verticalScale(30) }}
                renderItem={({ item }: any) => {
                  return (
                    <View style={styles.sizeViewContainer}>
                      <Text style={styles.sizeTextStyle}>
                        {item?.keyname}: <Text style={styles.largeTextStyle}>{item?.detail}</Text>
                      </Text>

                    </View>
                  )
                }}
              />
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row' }} >
                <View style={styles.dropdownMainStyle}>
                    <Text style={styles.qtyTextStyle}>Qty: {item?.attributes?.item_quantity_in_cart}</Text>
                </View>
            </View>
              {/* <QuantityDropdown
                availableQty={item?.attributes?.available_quantity}
                quantityCount={item?.attributes?.item_quantity_in_cart}
                handleQuantityCount={(val: any) => handleQuantityUpdate(val, item)}
              /> */}
              <Text style={styles.priceTextStyle}>{item?.attributes?.price}</Text>
            </View>
          </View>
        </View>
      </View>
    )
  };
  async function handleQuantityUpdate(params: any, item: any) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData.headers['access-token'],
        'client': userData.headers.client,
        'uid': userData.headers.uid
      }
      const data = {
        "cart_item": { "quantity": params },
        "item_id": item.id
      }
      try {
        const res = await apiCall('PUT', apiEndPoints.QUANTITY_UPDATE, data, header);
        if (res?.status == 200) {
          handleCheckoutDetail();
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };
  function handleChangeAddress() {
    navigation.navigate("MyAddressScreen")
  }
  function handleCheckoutEdit() {
    navigation.navigate("CartScreen")
    // navigation.navigate("OtherUserProfile", { data: params?.data })
  };
  function handleDefaultCard() {
    navigation.navigate("CardDetails")
  };
  function handleBankDetails() {
    navigation.navigate("BankAccountList")
  };



  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [loading, setLoading] = useState(false);

  const fetchPaymentSheetParams = async () => {
    const response = await fetch(`${API_URL}/payment-sheet`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const { paymentIntent, ephemeralKey, customer} = await response.json();

    return {
      paymentIntent,
      ephemeralKey,
      customer,
    };
  };

  const initializePaymentSheet = async () => {
    const {
      paymentIntent,
      ephemeralKey,
      customer,
    } = await fetchPaymentSheetParams();

    const { error } = await initPaymentSheet({
      merchantDisplayName: "Example, Inc.",
      customerId: customer,
      customerEphemeralKeySecret: ephemeralKey,
      paymentIntentClientSecret: paymentIntent,
      // Set `allowsDelayedPaymentMethods` to true if your business can handle payment
      //methods that complete payment after a delay, like SEPA Debit and Sofort.
      allowsDelayedPaymentMethods: true,
      defaultBillingDetails: {
        name: 'Jane Doe',
      }
    });
    if (!error) {
      setLoading(true);
    }
  };

  const openPaymentSheet = async () => {
    const { error } = await presentPaymentSheet();
    if (error) {
      Alert.alert(`Error code: ${error.code}`, error.message);
    } else {
      Alert.alert('Success', 'Your order is confirmed!');
    }
  };

  useEffect(() => {
    initializePaymentSheet();
  }, []);


  function handlePurchase() {
   if (checkoutDetail.attributes.default_address) {
      openPaymentSheet()
   } else{
    showCustomAlertMessage('Warning', 'Select shipping address', 'warning');
   }
  }
  return (
    <View style={{ flex: 1 }}>
      <CheckoutScreen
        flatListRef={flatListRef}
        handlePurchase={handlePurchase}
        onViewRef={onViewRef}
        handleBankDetails={handleBankDetails}
        handleDefaultCard={handleDefaultCard}
        viewConfigRef={viewConfigRef}
        handleCheckoutEdit={handleCheckoutEdit}
        hatArray={hatArray}
        renderItem={handleHatListRenderItem}
        scrollX={scrollX}
        currentIndex={currentIndex}
        checkoutDetail={checkoutDetail}
        shippingAddress={shippingAddress}
        handleChangeAddress={handleChangeAddress}
      />
    </View>
  );
};
export default CheckoutScreenView;
