import React, { useContext, useEffect, useRef, useState } from "react";
import { Animated, FlatList, Image, ImageBackground, Text, TouchableOpacity, View } from "react-native";
import { HAT1_IMAGE, HAT6_IMAGE, LIKE_IMAGE, UN_LIKE_IMAGE } from "../../../theme/constantImages";
import styles from "./component/styles";
import { verticalScale } from "../../../utils/scale";
import SoldOrderDetailsScreen from "./component/soldorderdetails";
import { colors } from "../../../theme/colors";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { BASEURL } from "../../../services/config";

const SoldOrderDetailsScreenView = (props: any) => {
  const { userData }: any = useContext(UserContext);
  const params = props?.route?.params?.data;
  const [hatArray, setHatArray] = useState([]);
  const [orderDetails, setOrderDetails] = useState<any>(null);
  const [shippingAddress, setShippingAddress] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = new Animated.Value(0);
  const navigation: any = useNavigation();
  const [isLoading,setIsLoading] = useState(true)
  const flatListRef: any = useRef();
  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 50 });
  const onViewRef = React.useRef((viewableItems: any, changed: any) => {
    const currentIndex: any = viewableItems.changed.length > 0 && viewableItems.changed[0].index;
    if (currentIndex >= 0) {
      setCurrentIndex(currentIndex);
    }
  });
  const isFocused = useIsFocused();

  useEffect(() => {
    handleList();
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
        const res = await apiCall('GET', apiEndPoints.ORDER_DETAILS+ `${params?.attributes?.order_id}` , null, header);
        if (res.status == 200) {
          console.log("ORDER_DETAILS res:", res)
          setIsLoading(false);
          setOrderDetails(res.data.data)
          setHatArray(res?.data?.data?.attributes?.sells)
          setShippingAddress(JSON.parse(res?.data?.data?.attributes?.shipping_address))
        }
      } catch (error: any) {
        setIsLoading(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      setIsLoading(false);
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
    return (
      <View style={styles.listDataView}>
      <View style={styles.sliderContainer}>
        <ImageBackground imageStyle={{ borderRadius: verticalScale(8) }} style={[styles.mainListHatImageStyle]} source={{ uri: item?.attributes?.item_picture_url }} >
          {/* {item?.attributes?.is_liked ?
            <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleFvrt(index, item?.id, false)}>
              <Image resizeMode="contain" style={styles.likeUnLikeImage} source={LIKE_IMAGE} />
            </TouchableOpacity> :
            <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleFvrt(index, item?.id, true)}>
              <Image resizeMode="contain" style={styles.likeUnLikeImage} source={UN_LIKE_IMAGE} />
            </TouchableOpacity>} */}
        </ImageBackground>
        <View style={styles.contentSecondData}>
          <View style={{ paddingTop: verticalScale(10) }}>
            <Text numberOfLines={1} style={[styles.contentTitle, { width: '50%' }]}>{item?.attributes?.item_title}</Text>
            <Text numberOfLines={1} style={styles.contentDescription}>{item?.attributes?.item_description}</Text>
            <FlatList
              data={[
                {
                  keyname: 'Size',
                  detail: item?.attributes?.item_size_name ? item?.attributes?.item_size_name : 'N/A',
                },
                {
                  keyname: 'Condition',
                  detail: item?.attributes?.item_condition_name ? item?.attributes?.item_condition_name : 'N/A',
                },
                {
                  keyname: 'Style',
                  detail: item?.attributes?.item_type_name ? item?.attributes?.item_type_name : 'N/A',
                },
                {
                  keyname: 'Color',
                  detail: item?.attributes?.item_color_name ? item?.attributes?.item_color_name: 'N/A',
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
                <Text style={styles.qtyTextStyle}>Qty: {item?.attributes?.quantity}</Text>
              </View>
            </View>
            <Text style={styles.priceTextStyle}>{item?.attributes?.price}</Text>
          </View>
        </View>
      </View>
    </View>
    )
  };

  function handleChat() {
    navigation.navigate("UserChatScreen", { data: orderDetails?.attributes?.purchased_by })
  };

  function handleChangeAddress() {
    navigation.navigate("MyAddressScreen")
  }
  function handleCheckoutEdit() {
    navigation.navigate("OtherUserProfile", { data: params?.data })
  };
  function handleBankDetails() {
    navigation.navigate("BankAccountList")
  };
  function handleUser() {
    navigation.navigate("Profile")
  };
  return (
    <View style={{ flex: 1 }}>
      <SoldOrderDetailsScreen
        flatListRef={flatListRef}
        onViewRef={onViewRef}
        handleUser={handleUser}
        orderDetails={orderDetails}
        handleBankDetails={handleBankDetails}
        isLoading={isLoading}
        shippingAddress={shippingAddress}
        viewConfigRef={viewConfigRef}
        handleCheckoutEdit={handleCheckoutEdit}
        hatArray={hatArray}
        renderItem={handleHatListRenderItem}
        scrollX={scrollX}
        currentIndex={currentIndex}
        handleChangeAddress={handleChangeAddress}
        handleChat={handleChat}
      />
    </View>
  );
};
export default SoldOrderDetailsScreenView;
