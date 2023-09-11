import React, { useContext, useEffect, useState } from "react";
import { Image, ImageBackground, Text, View } from "react-native";
import CartScreen from "./component/cartscreen";
import { ADD_ICON, HAT3_IMAGE, HAT_IMAGE, LINE_IMAGE, RECTANGLE_IMAGE, REMOVE_CART_ICON, USER_ICON } from "../../../theme/constantImages";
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

const CartScreenView = (props: any) => {
  const { productData, userData, setProductData }: any = useContext(UserContext);
  const [cartData, setCartData] = useState([1,2,3])
  const [cartItems, setCartItems] = useState<any>([
    {
      id: 0,
      image: HAT_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 240',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
  ]);

  useEffect(() => {
    // handleCartListing();
  }, [userData])
  async function handleCartListing() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData.headers['access-token'],
        'client': userData.headers.client,
        'uid': userData.headers.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.GET_CART_ITEMS, null, header);
        console.log("🚀 ~ file: index.tsx:47 ~ handleCartListing ~ res:", res)
        if (res.status == 200) {
          setCartData(res.data.data);
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

  function handleCartItem({ item, index }: any) {
    return (
      <><TouchableOpacity style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <Image style={styles.mainHatImageStyle} source={item.image} />
          <TouchableOpacity style={styles.touchlikeIconStyle}>
            <Image resizeMode="contain" style={styles.likeIconStyle} source={REMOVE_CART_ICON} />
          </TouchableOpacity>
        </View>
        <Text numberOfLines={1} style={styles.contentMainTitle}>{item?.title}</Text>
        <Text style={styles.hatPriceStyle}>{item?.price}</Text>
      </TouchableOpacity>

        {item.text === 'tesing' && <ImageBackground resizeMode="contain" style={{ width: verticalScale(100), height: verticalScale(80), alignItems: 'center', justifyContent: 'center' }} source={RECTANGLE_IMAGE}>
          <Image style={{ width: verticalScale(25), height: verticalScale(25) }} source={ADD_ICON} />
        </ImageBackground>}
      </>
    )
  };


  function handleCartData({ item, index }: any) {
    return (
      <>
      <View style={styles.mainCartItemContainer}>
        <View style={styles.userProfileContainer}>
          <Image resizeMode="contain" style={styles.userProfileStyle} source={USER_ICON} />
          <View style={styles.mainProfileFirstContain}>
            <View style={styles.userNameContainer}>
              <Text style={styles.userNameTextStyle}>Mohit@12</Text>
              <StarRating disable={true} starStyle={styles.starRatingStyle} totalStars={5} selectedStars={3} onRate={(e: any) => { }} />
              <Text style={styles.itemTextStyle}>3 Item</Text>
            </View>
            <View style={styles.priceMainContainer}>
              <Text style={styles.mainHatTextStyle}>$200.00</Text>
              <View style={styles.shippingContainer}>
                <Text style={styles.shippingTextStyle}>Shipping:</Text>
                <Text style={[styles.itemTextStyle, { fontSize: verticalScale(15) }]}>   $20.00</Text>
              </View>
            </View>
          </View>
        </View>
        <FlatList
          data={cartItems}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_item, index) => `_key${index.toString()}`}
          renderItem={handleCartItem}
          horizontal
          contentContainerStyle={{}} />
        <View>
          <Image style={[styles.borderStyles, { marginTop: verticalScale(15), marginBottom: 0 }]} source={LINE_IMAGE} />
          <View style={styles.editRemoveMainContainer}>
            <View style={styles.editRemoveView}>
              <Text style={styles.editTextStyle}>{strings.editLabel}</Text>
              <Text style={styles.lineStyle}> | </Text>
              <Text style={[styles.editTextStyle, { color: colors.primaryRedColor }]}>{strings.removeLabel}</Text>
            </View>
            <View style={styles.checkoutView}>
              <Text style={styles.checkoutTextStyle}>{strings.checkoutLabel}</Text>
            </View>
          </View>
        </View>
      </View><Image style={[styles.borderStyles]} source={LINE_IMAGE} /></>
    )
  };


  // const removeFromCart = () => {
  //   setProductData(productData.filter((item:any) => item.id !== contentData.id));
  // };

  return (
    <View style={{ flex: 1 }}>
      <CartScreen
        cartItems={cartItems}
        handleCartItem={handleCartItem}
        handleCartData={handleCartData}
        cartData={cartData}
      />

    </View>
  );
};
export default CartScreenView;
