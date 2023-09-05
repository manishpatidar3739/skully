import React, { useContext, useState } from "react";
import { Image, Text, View } from "react-native";
import CartScreen from "./component/cartscreen";
import { HAT2_IMAGE, HAT3_IMAGE, HAT_IMAGE, LIKE_IMAGE, LINE_IMAGE, USER_ICON } from "../../../theme/constantImages";
import styles from "./component/styles";
import { TouchableOpacity } from "react-native";
import StarRating from "../../../components/RatingComponent/Rating";
import { verticalScale } from "../../../utils/scale";
import { FlatList } from "react-native";
import strings from "../../../components/locales";
import { colors } from "../../../theme/colors";
import { UserContext } from "../../../utils/UserContext";

const CartScreenView = (props: any) => {
  const { productData, setProductData }: any = useContext(UserContext);
  console.log("productData:", productData)

  const [cartData, setCartData] = useState([1, 2, 3])
  const [cartItems, setCartItems] = useState([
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
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
  ]);

  function handleCartItem({ item, index }: any) {
    return (
      <TouchableOpacity style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <Image style={styles.mainHatImageStyle} source={item.image} />
          <TouchableOpacity style={styles.touchlikeIconStyle}>
            <Image resizeMode="contain"  style={styles.likeIconStyle} source={LIKE_IMAGE} />
          </TouchableOpacity>
        </View>
        <Text numberOfLines={1} style={styles.contentMainTitle}>{item?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.price}</Text>
      </TouchableOpacity>
    )
  };
  function handleCartData({ item, index }: any) {
    return (
      <><View style={styles.mainCartItemContainer}>
        <View style={styles.userProfileContainer}>
          <Image resizeMode="contain" style={styles.userProfileStyle} source={USER_ICON} />
          <View style={styles.mainProfileFirstContain}>
            <View style={styles.userNameContainer}>
              <Text style={styles.userNameTextStyle}>Mohit@12</Text>
              <StarRating starStyle={styles.starRatingStyle} totalStars={5} selectedStars={3} onRate={(e: any) => { }} />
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
          numColumns={3}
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
