import React, { useContext, useEffect, useState } from "react";
import { Image, Text, View } from "react-native";
import CartScreen from "./component/cartscreen";
import { ADD_ICON, LINE_IMAGE, QUANTITY_DROPDOWN_ICON, REMOVE_CART_ICON } from "../../../theme/constantImages";
import styles from "./component/styles";
import { TouchableOpacity } from "react-native";
import StarRating from "../../../components/RatingComponent/Rating";
import { verticalScale } from "../../../utils/scale";
import { FlatList } from "react-native";
import strings from "../../../components/locales";
import { colors } from "../../../theme/colors";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { BASEURL } from "../../../services/config";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import QuantityDropdown from "../../../components/QuantityDropDown";
import ImageLoader from "../../../components/ImageLoader/imageloader";
import Dropdownquantity from "../../../components/dropdownquantity";

const CartScreenView = (props: any) => {
  const navigation: any = useNavigation();
  const isFocused: any = useIsFocused();
  const { productData, userData }: any = useContext(UserContext);
  const [cartData, setCartData] = useState([])
  const [cartItems, setCartItems] = useState<any>([]);
  const [isLoading, setIsLoading] = useState<any>(true);
  const [modalVisible, setModalVisible] = useState(false);


  useEffect(() => {
    handleCartListing();
  }, [isFocused])
  async function handleCartListing() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.GET_CART_ITEMS, null, header);
        if (res.status == 200) {
          setIsLoading(false)
          setCartData(res.data.data);
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function getResultArray(funType: string, params: any) {
    if (funType === 'sellerCart') {
      const resultArray = params?.map((item: any) => item.id);
      return resultArray;
    } else {
      return [params?.id];
    }
  };

  async function handleRemoveCartItem(params: any, funType: any) {
    const result = getResultArray(funType, params);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      const data = {
        item_ids: result
      }
      try {
        const res = await apiCall('DELETE', apiEndPoints.DELETE_ITEM_FROM_CART, data, header);
        if (res.status == 200) {
          handleCartListing();
          showCustomAlertMessage('Success', 'Removed item successfully', 'success')
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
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
        if (res.status == 200) {
          handleCartListing();
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleDetail(item: any) {
    navigation.push("ContentDetail", { data: item })
  };

  function convertToCurrencyFormat(originalValue: any) {
    const floatValue = parseFloat(originalValue.replace('$ ', ''));
    const roundedValue = floatValue.toFixed(2);
    const convertedValue = `$ ${roundedValue}`;
    return convertedValue;
  }
  function handleCartItem({ item, index }: any) {
    const array = Array.from({ length: item?.attributes?.available_quantity }, (_, i) => i + 1);
    const quantityOptions = array; // You can customize the options
    const transformedArray = quantityOptions.map((number) => ({ name: String(number) }));
    return (
      <>
        <TouchableOpacity onPress={() => handleDetail(item)} style={styles.listContain}>
          <View style={styles.imageMainContain}>
            <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
            <TouchableOpacity onPress={() => handleRemoveCartItem(item, false)} style={styles.touchlikeIconStyle}>
              <Image resizeMode="contain" style={styles.likeIconStyle} source={REMOVE_CART_ICON} />
            </TouchableOpacity>
          </View>
          <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(80) }]}>{item?.attributes?.title}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={styles.hatPriceStyle}>{item?.attributes?.price}</Text>

            <Dropdownquantity
              dropDownLabelText={''}
              currentValued={item?.attributes?.item_quantity_in_cart}
              labelField={"name"}
              isDropDownText={true}
              placeHolderMainStyle={{ fontSize: verticalScale(9) }}
              data_list={transformedArray}
              isMultiple={false}
              item={item}
              handleCartListing={handleCartListing}
              dropDownImageStyle={{ width: verticalScale(12), height: verticalScale(12) }}
            />
            <View>

            </View>
          </View>
        </TouchableOpacity>
      </>
    )
  };

  function handleEditItems(item: any) {
    navigation.navigate("OtherUserProfile", { data: item })
  };

  function handleCartData({ item, index }: any) {
    return (
      <>
        <View style={styles.mainCartItemContainer}>
          <View style={styles.userProfileContainer}>
            <TouchableOpacity onPress={()=> handleEditItems(item)}>
              <ImageLoader resizeMode="contain" mainImageStyle={styles.userProfileStyle} source={{ uri: item?.attributes?.profile_picture_url }} />
            </TouchableOpacity>
            <View style={styles.mainProfileFirstContain}>
              <View style={styles.userNameContainer}>
                <Text style={styles.userNameTextStyle}>{item?.attributes?.name}</Text>
                <StarRating disable={true} starStyle={styles.starRatingStyle} totalStars={5} selectedStars={item?.attributes?.rating} onRate={(e: any) => { }} />
                <Text style={styles.itemTextStyle}>{item?.attributes?.item_count} Item</Text>
              </View>
              <View style={styles.priceMainContainer}>
                <Text style={styles.mainHatTextStyle}>{convertToCurrencyFormat(item?.attributes?.items_total_price)}</Text>
                <View style={styles.shippingContainer}>
                  <Text style={styles.shippingTextStyle}>Shipping:</Text>
                  <Text style={[styles.itemTextStyle, { fontSize: verticalScale(15) }]}> {item?.attributes?.shipping_price}</Text>
                </View>
              </View>
            </View>
          </View>
          <FlatList
            data={item?.attributes?.cart_items}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            renderItem={handleCartItem}
            horizontal
            ListFooterComponent={() => {
              return (
                <TouchableOpacity onPress={() => handleEditItems(item)} style={styles.uploadSquareContainer}>
                  <Image style={{ width: verticalScale(25), height: verticalScale(25) }} source={ADD_ICON} />
                </TouchableOpacity>
              )
            }}
            contentContainerStyle={{ paddingHorizontal: verticalScale(10) }} />
          <View>
            <Image style={[styles.borderStyles, { marginTop: verticalScale(15), marginBottom: 0 }]} source={LINE_IMAGE} />
            <View style={styles.editRemoveMainContainer}>
              <View style={styles.editRemoveView}>
                {/* <TouchableOpacity onPress={() => handleEditItems(item)}>
                  <Text style={styles.editTextStyle}>{strings.editLabel}</Text>
                </TouchableOpacity>
                <Text style={styles.lineStyle}> | </Text> */}
                <TouchableOpacity onPress={() => handleRemoveCartItem(item?.attributes?.cart_items, 'sellerCart')}>
                  <Text style={[styles.editTextStyle, { color: colors.primaryRedColor }]}>{strings.removeLabel}</Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity onPress={() => handleCheckout(item)} style={[styles.checkoutView]}>
                <Text style={styles.checkoutTextStyle}>{strings.checkoutLabel}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <Image style={[styles.borderStyles, { width: '90%' }]} source={LINE_IMAGE} />
      </>
    )
  };

  function handleCheckout(item: any) {
    navigation.navigate("Checkout", { data: item })
  };

  function handleBackButtonAction() {
    if(cartData?.length > 0) {
      navigation.goBack(null)
    } else {
      navigation.navigate("HomeTab");
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <CartScreen
        cartItems={cartItems}
        handleCartItem={handleCartItem}
        isLoading={isLoading}
        handleCartData={handleCartData}
        cartData={cartData}
        handleBackButtonAction={handleBackButtonAction}
      />

    </View>
  );
};
export default CartScreenView;
