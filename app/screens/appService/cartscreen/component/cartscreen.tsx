import React from "react";
import { FlatList, Image, ListRenderItem, ScrollView, Text, TouchableWithoutFeedback, View } from "react-native";
import Header from "../../../../components/Header";
import { BACK_ICON } from "../../../../theme/constantImages";
import styles from "./styles";
import strings from "../../../../components/locales";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import { verticalScale } from "../../../../utils/scale";
import AnimatedLottieView from "lottie-react-native";
import { CART_EMPTY } from "../../../../theme/lottiejson";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import { DimensionsScale } from "../../../../theme/Dimensions";

interface CartScreenInterface {
  cartData: any;
  handleCartData: ListRenderItem<any> | null | undefined;
  cartItems: any;
  handleCartItem: any;
  handleBackButtonAction: any;
  isLoading: any;
}

const CartScreen = (props: CartScreenInterface) => {
  return (
    <TouchableWithoutFeedback style={styles.mainContainer}>
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          HeaderText={strings.cartLabel}
          leftImg={BACK_ICON}
          isRightHeaderText={true}
          isGoBack={false}
          handleBackButton={props.handleBackButtonAction}
        />
      </View>
      <View style={styles.secondContainer}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
          {props?.isLoading ?
            <FlatList
              data={[{}, {}]}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              showsVerticalScrollIndicator={false}
              renderItem={() => {
                return (
                  <SkeletonPlaceholder borderRadius={4}>
                    <View style={{ width: DimensionsScale.width/1.1, height: verticalScale(120), marginVertical: 20,marginHorizontal:30,alignSelf:'center' }} />
                  </SkeletonPlaceholder>
                )
              }}
            />
            :
            <FlatList
              data={props?.cartData}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              renderItem={props.handleCartData}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={() => {
                return (
                  <View style={{ width: '100%' }}>
                    <AnimatedLottieView
                      style={{ width: verticalScale(190), height: verticalScale(190) }}
                      source={CART_EMPTY}
                      autoPlay
                      loop
                    />
                    <Text style={{ fontFamily: fonts.heavy, color: colors.blackCommonColor, fontSize: verticalScale(16), textAlign: 'center', paddingTop: verticalScale(20) }}>Your cart is empty!</Text>
                  </View>
                )
              }}
            />}
        </ScrollView>
      </View>
    </View>

    </TouchableWithoutFeedback>
  );
};

export default CartScreen;
