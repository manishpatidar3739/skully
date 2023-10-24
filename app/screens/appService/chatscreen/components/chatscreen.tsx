import React from "react";
import { View, FlatList, Text } from "react-native";
import { CART_IMAGE, SEARCH_ICON_HEADER } from "../../../../theme/constantImages";
import styles from "./styles";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { fonts } from "../../../../theme/Fonts";
import { verticalScale } from "../../../../utils/scale";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import { DimensionsScale } from "../../../../theme/Dimensions";
import { colors } from "../../../../theme/colors";
import { RefreshControl } from "react-native";

interface ChatScreenViewInterface {
  handleSearching(e: string): void;
  isLoading: any;
  chattingList: any;
  handleChattingList: any;
  handleCart: any;
  cartItemCount: any;
  onRefresh: any;
  refreshing: any;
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
          onChangeText={(e) => props.handleSearching(e)}
          keyboardType="default"
          showRightImage={true}
          style={{
            width: '82%',
            fontFamily: fonts.light
          }}
          notValidWithFormik={true}
          rightIconStyle={styles.rightIconStylesInput}
        />
        {props?.isLoading ?
          <FlatList
            data={[{}, {}, {}, {}, {}]}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            renderItem={() => {
              return (
                <SkeletonPlaceholder borderRadius={4}>
                  <View style={styles.skeletonStyle} />
                </SkeletonPlaceholder>
              )
            }}
          />
          :
          <FlatList
            contentContainerStyle={{ paddingTop: verticalScale(20) }}
            data={props.chattingList}
            renderItem={props.handleChattingList}
            refreshControl={<RefreshControl
              colors={["#9Bd35A", "#689F38"]}
              refreshing={props.refreshing}
              onRefresh={props.onRefresh} />}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={() => {
              return (
                <View style={{ height: verticalScale(110)}}>
                  <Text style={{ fontFamily: fonts.heavy,textAlign:'center', fontSize: verticalScale(16), color: colors.blackCommonColor }}>Chat listing not available</Text>
                </View>
              )
            }}
          />}
      </View>
    </View>
  );
};
export default ChatScreenView;
