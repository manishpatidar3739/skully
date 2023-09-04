import React from "react";
import { FlatList, Image, ListRenderItem, ScrollView, Text, View } from "react-native";
import Header from "../../../../components/Header";
import { BACK_ICON, LINE_IMAGE, USER_ICON } from "../../../../theme/constantImages";
import styles from "./styles";
import strings from "../../../../components/locales";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import StarRating from "../../../../components/RatingComponent/Rating";

interface CartScreenInterface {
  cartData: readonly any[] | null | undefined;
  handleCartData: ListRenderItem<any> | null | undefined;
  cartItems: readonly any[] | null | undefined;
  handleCartItem: ListRenderItem<any> | null | undefined;
}

const CartScreen = (props: CartScreenInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          HeaderText={strings.cartLabel}
          leftImg={BACK_ICON}
          isRightHeaderText={true}
          isGoBack={true}
        />
      </View>
      <View style={styles.secondContainer}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
          <FlatList
            data={props?.cartData}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            renderItem={props.handleCartData}
            showsVerticalScrollIndicator={false}
          />
        </ScrollView>
   </View>
    </View>
  );
};

export default CartScreen;
