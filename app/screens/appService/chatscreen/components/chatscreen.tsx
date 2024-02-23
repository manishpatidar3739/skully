import React, { useEffect, useRef } from "react";
import { View, FlatList, Text, Animated } from "react-native";
import { CART_IMAGE, GUEST_POSTER, SEARCH_ICON_HEADER } from "../../../../theme/constantImages";
import styles from "./styles";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { fonts } from "../../../../theme/Fonts";
import { verticalScale } from "../../../../utils/scale";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import { DimensionsScale } from "../../../../theme/Dimensions";
import { colors } from "../../../../theme/colors";
import { RefreshControl } from "react-native";
import { Image } from "react-native";
import Button from "../../../../components/Button";
import { useNavigation } from "@react-navigation/core";
import { useAuth } from "../../../../contexts/Auth";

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
  const navigation: any = useNavigation();
  function handleSignIn() {
    navigation.push("SignIn")
  };
  const translateY = useRef(new Animated.Value(1000)).current;
  useEffect(() => {
    // Animate the view from bottom to top when the component mounts
    Animated.timing(translateY, {
      toValue: 0,
      duration: 500,
      useNativeDriver: false, // Make sure to set useNativeDriver to false for Android
    }).start();
  }, []);
  const { authData } = useAuth();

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
          MainHeadStyle={{ flex: 3 }}
          rightHeaderContainer={{ flex: 1.5,left: verticalScale(10) }}
          isCartCount={props?.cartItemCount > 0 ? props.cartItemCount : false}
        />
      </View>
      <View style={styles.secondContainer}>
        {authData ?
          <>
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
                    <View style={{ height: verticalScale(110) }}>
                      <Text style={{ fontFamily: fonts.heavy, textAlign: 'center', fontSize: verticalScale(16), color: colors.blackCommonColor }}>Chat listing not available</Text>
                    </View>
                  )
                }}
              />}
          </>

          :
          <Animated.View
            style={{
              flex: 1,
              justifyContent: 'flex-end',
              alignItems: 'center',
              backgroundColor: colors.secondaryThemeColor
            }}
          >
            <View style={{ backgroundColor: colors.primaryThemeGradient, padding: 20, width: '100%', height: '100%' }}>
              <View style={{ flex: 3.2, justifyContent: 'center', alignItems: 'center', marginTop: verticalScale(30) }}>
                <Image style={{ height: verticalScale(190), width: verticalScale(200) }} source={GUEST_POSTER} />
                <View style={{ paddingVertical: verticalScale(20) }}>
                  <Text style={{ fontFamily: fonts.heavy, color: colors.blackCommonColor, fontSize: verticalScale(20) }}>Enhance App Experience</Text>
                </View>
                <View style={{ paddingVertical: verticalScale(20), paddingTop: 0 }}>
                  <Text style={{ fontFamily: fonts.light, color: colors.blackCommonColor, fontSize: verticalScale(15), textAlign: 'center' }}>For a more comprehensive experience of the app, please log in or register.</Text>
                </View>
              </View>
              <View style={{ flex: 2.8, justifyContent: 'center', alignItems: 'center' }}>
                <Button buttonText={'Sign In/Sign Up'} onPress={handleSignIn} />
              </View>
            </View>
          </Animated.View>}
      </View>
    </View>
  );
};
export default ChatScreenView;
