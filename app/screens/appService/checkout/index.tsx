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
import { retrievePaymentIntent, useStripe } from "@stripe/stripe-react-native";
import Modal from "react-native-modal";
import AnimatedLottieView from "lottie-react-native";
import { ORDER_SUCCESS } from "../../../theme/lottiejson";
import { DimensionsScale } from "../../../theme/Dimensions";
import { fonts } from "../../../theme/Fonts";
import Dropdownquantity from "../../../components/dropdownquantity";

const CheckoutScreenView = (props: any) => {
  const { userData }: any = useContext(UserContext);
  const params = props?.route?.params;
  const [hatArray, setHatArray] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const isFocused = useIsFocused();
  const [checkoutDetail, setCheckoutDetail] = useState<any>({});
  const [shippingAddress, setShippingAddress] = useState(null);
  const [defaultCardLabelData, setdefaultCardLabelData] = useState('');
  const [defaultBankLabelData, setdefaultBankLabelData] = useState('');
  const [orderConfirmModal, setOrderConfirmModal] = useState(false);
  const [isTaxLoading, setIsTaxLoading] = useState(true);
  const [isPurchaseEnable, setIsPurchaseEnable] = useState<any>();
  const [taxDetails, setTaxDetails] = useState<any>([]);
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
    return () => {
      setTaxDetails([]);
    };
  }, [isFocused])


  async function handleDetail() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        let res;
        if (params?.data?.id) {
          res = await apiCall('GET', apiEndPoints.CHECKOUT_DETAIL + params?.data?.id, null, header);
        } else {
          res = await apiCall('GET', apiEndPoints.CHECKOUT_DETAIL + checkoutDetail?.id, null, header);
        }
        if (res.status == 200) {
          // setIsLoading(false)
          initializePaymentSheet(res?.data?.data)
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  async function handleCheckoutDetail() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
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

  useEffect(() => {
    handleDetail();
    return () => {
      setTaxDetails([]);
    };
  }, [shippingAddress])

  useEffect(() => {
    handleList()
    return () => {
      setTaxDetails([]);
    };
  }, [isFocused]);

  function formatLastFourDigits(number: any) {
    const numberAsString = number.toString();
    const lastFourDigits = numberAsString.slice(-4);
    const maskedNumber = "x".repeat(numberAsString.length - 4) + "-" + lastFourDigits;
    return maskedNumber;
  }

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
          const itemsWithDefaultForPurchase = res.data.data.filter((item: any) => item?.attributes?.default_for_purchase);
          setdefaultCardLabelData(itemsWithDefaultForPurchase[0]?.attributes?.card_number ? formatLastFourDigits(itemsWithDefaultForPurchase[0]?.attributes?.card_number) : "")
        }
        const resbank = await apiCall('GET', apiEndPoints.BANK_LIST_CREATE, null, header);
        if (resbank.status == 200) {
          const itemsWithDefaultForPurchase = resbank?.data?.data.filter((item: any) => item?.attributes?.default_for_purchase);
          setdefaultBankLabelData(itemsWithDefaultForPurchase[0]?.attributes?.account_number ? formatLastFourDigits(itemsWithDefaultForPurchase[0]?.attributes?.account_number) : "")
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }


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
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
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
    const array = Array.from({ length: item?.attributes?.available_quantity }, (_, i) => i + 1);
    const quantityOptions = array; // You can customize the options
    const transformedArray = quantityOptions.map((number) => ({ name: String(number) }));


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
                    detail: item?.attributes?.hat_size_name ? item?.attributes?.hat_size_name : 'N/A',
                  },
                  {
                    keyname: 'Condition',
                    detail: item?.attributes?.hat_condition_name ? item?.attributes?.hat_condition_name : 'N/A',
                  },
                  {
                    keyname: 'Style',
                    detail: item?.attributes?.hat_type_name ? item?.attributes?.hat_type_name : 'N/A',
                  },
                  {
                    keyname: 'Color',
                    detail: item?.attributes?.hat_color_name ? item?.attributes?.hat_color_name : 'N/A',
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
              {/* <Dropdownquantity
                dropDownLabelText={''}
                currentValued={item?.attributes?.item_quantity_in_cart ? item?.attributes?.item_quantity_in_cart : 1}
                labelField={"name"}
                isDropDownText={true}
                placeHolderMainStyle={{ fontSize: verticalScale(9) }}
                data_list={transformedArray}
                isMultiple={false}
                item={item}
                handleCartListing={handleCheckoutDetail}
                dropDownImageStyle={{ width: verticalScale(12), height: verticalScale(12) }}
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
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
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
    navigation.navigate("CardDetails", { navType: "isPurchase" })
  };
  function handleBankDetails() {
    navigation.navigate("BankAccountList", { navType: "isPurchase" })
  };

  const { initPaymentSheet, presentPaymentSheet } = useStripe();

  const [loading, setLoading] = useState(false);

  function convertToInteger(value: any) {
    // Remove the dollar sign and any spaces
    const cleanedValue = value.replace(/\$/g, '').replace(/\s/g, '');
    // Parse the cleaned string to an integer and multiply by 100
    const intValue = parseInt(cleanedValue, 10) * 100;
    return intValue;
  };

  const fetchPaymentSheetParams = async (params: any) => {
    const amount = params?.attributes?.raw_total_price * 100;
    const roundedNumberString = amount.toFixed(2);
    const roundedNumber = parseFloat(roundedNumberString);
    const hatIDArray = params?.attributes.cart_items.map((item: any) => item.id);
   
    const result = params?.attributes.cart_items.map((value: any) => {
      const amountString = value.attributes.price;
      const numericString = amountString.replace(/[^0-9.]/g, '');
      const numericValue = parseFloat(numericString);
      return (
        {
          item_id: value.id,
          quantity: value.attributes.item_quantity_in_cart,
          amount: numericValue
        }
      )
    });
    
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      const data = {
        "amount": roundedNumber,
        "hat_ids": hatIDArray,
        "shipping_address": params?.attributes?.default_address,
        "buyer_email": userData.data.data.attributes.email,
        "buyer_name": userData.data.data.attributes.name,
        "buyer_phonenumber": userData.data.data.attributes?.phone_number,
        "seller_id": params?.id,
        "buyer_id": userData?.data?.data?.id,
        "items_data": JSON.stringify(result),
      }
      try {
        const res = await apiCall('POST', apiEndPoints.PAYMENT_SHEET, data, header);
        console.log("🚀 ~ fetchPaymentSheetParams ~ res:", res)
        if (res?.data?.success === false) {
          console.log("🚀 ~ fetchPaymentSheetParams ~ res.data.data.code:", res.data.data.code)
          if (res?.data?.data?.code == "customer_tax_location_invalid") {
            setIsPurchaseEnable(true);
            setIsTaxLoading(false);
            showCustomAlertMessage('Warning', res?.data?.data?.message, 'warning', '', 'top', '', 4500, { height: 130 });
          }
          setIsPurchaseEnable(true);
          setIsTaxLoading(false);


        } else {
          setIsTaxLoading(false)
          setTaxDetails(res?.data?.tax_details)
          setIsPurchaseEnable(false);
          return res;
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  const initializePaymentSheet = async (params: any) => {
    const { data }: any = await fetchPaymentSheetParams(params);
    await initPaymentSheet({
      merchantDisplayName: "Skully Marketplace",
      customerId: data?.customer,
      customerEphemeralKeySecret: data?.ephemeralKey,
      paymentIntentClientSecret: data?.paymentIntent,
      // Set `allowsDelayedPaymentMethods` to true if your business can handle payment
      //methods that complete payment after a delay, like SEPA Debit and Sofort.
      allowsDelayedPaymentMethods: true,
      style: 'alwaysDark',
      defaultBillingDetails: {
        name: userData?.data?.data?.attributes?.name,
      }
    })
  };

  const openPaymentSheet = async () => {
    const { error } = await presentPaymentSheet();
    if (error) {
      // showCustomAlertMessage('Error', error?.message, 'danger');
    } else {
      setOrderConfirmModal(true)
      setTimeout(() => {
        setOrderConfirmModal(false)
        navigation.navigate("Sell")
      }, 3000);
    }
  };

  function handleConfirmPurchase() {
    if (checkoutDetail?.attributes?.default_address) {
      openPaymentSheet()
    } else {
      showCustomAlertMessage('Warning', 'Select shipping address', 'warning');
    }
  };

  function handlePurchase() {
    if (checkoutDetail?.attributes?.default_address) {
      Alert.alert(
        '',
        'Are you sure you want to purchase this item?',
        [
          { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
          { text: 'Yes', onPress: () => handleConfirmPurchase() },
        ],
        { cancelable: false }
      )
    } else {
      showCustomAlertMessage('Warning', 'Select shipping address', 'warning');
    }
  };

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
        taxDetails={taxDetails}
        defaultBankLabelData={defaultBankLabelData}
        defaultCardLabelData={defaultCardLabelData}
        currentIndex={currentIndex}
        checkoutDetail={checkoutDetail}
        shippingAddress={shippingAddress}
        isTaxLoading={isTaxLoading}
        isPurchaseEnable={isPurchaseEnable}
        handleChangeAddress={handleChangeAddress}
      />
      <Modal
        isVisible={orderConfirmModal}
        animationInTiming={500}
        animationOutTiming={1000}
        backdropTransitionInTiming={500}
        backdropTransitionOutTiming={1000}
        onBackdropPress={() => setOrderConfirmModal(!orderConfirmModal)}
        onBackButtonPress={() => setOrderConfirmModal(!orderConfirmModal)}
        style={{
          margin: 0,
        }}
        avoidKeyboard={false}
      >
        <View style={[styles.modalContainer]}>
          <View style={{ flex: 1, width: '100%' }}>
            <View style={{ flex: 4, alignItems: 'center', justifyContent: 'center' }}>
              <AnimatedLottieView
                source={ORDER_SUCCESS}
                autoPlay
                duration={4000}
                loop={false}
                style={{
                  height: DimensionsScale.height / 3.8,
                  width: DimensionsScale.width / 3.8,
                }}
              />
            </View>
            <View style={{ flex: 2, alignItems: 'center', justifyContent: 'flex-start' }}>
              <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(23), color: colors.secondaryThemeColor }}>Order Placed</Text>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};
export default CheckoutScreenView;
