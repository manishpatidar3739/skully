import React from "react";
import { View, FlatList } from "react-native";
import { CART_IMAGE, SEARCH_ICON_HEADER } from "../../../../theme/constantImages";
import styles from "./styles";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { fonts } from "../../../../theme/Fonts";
import { verticalScale } from "../../../../utils/scale";

interface ChatScreenViewInterface {
  chattingList: any;
  handleChattingList: any;
  handleCart: any;
  cartItemCount: any;
}

const ChatScreenView = (props: ChatScreenViewInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          leftImg={false}
          isLeftHeaderText={true}
          leftHeaderText={'Chat'}
          noMiddleLabel={true}
          RightImage={CART_IMAGE}
          onPressRightImage={props.handleCart}
          leftHeaderContainer={{ flex: 1.5 }}
          rightHeaderContainer={{ flex: 1.5 }}
          MainHeadStyle={{ flex: 3 }}
          isCartCount={props?.cartItemCount > 0 ? props.cartItemCount : false}
        />
      </View>
      <View style={styles.secondContainer}>
        <RNTextInput
          mainContainerInput={styles.mainInputContainer}
          editable={true}
          rightImage={SEARCH_ICON_HEADER}
          placeholder="Search by name"
          keyboardType="default"
          showRightImage={true}
          style={{
            width: '82%',
            fontFamily: fonts.light
          }}
          notValidWithFormik={true}
          rightIconStyle={styles.rightIconStylesInput}
        />
        <FlatList
          contentContainerStyle={{ paddingTop: verticalScale(20) }}
          data={props.chattingList}
          renderItem={props.handleChattingList}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};
export default ChatScreenView;
