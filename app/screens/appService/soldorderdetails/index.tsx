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
  const params = props?.route?.params;
  const [hatArray, setHatArray] = useState([
    {
      attributes:
      {
        id: 0,
        image: HAT6_IMAGE,
        title: 'Orange Trilby Hat',
        description: 'Go full throttle with this modern five-panel baseball cap...',
        price: '$ 240',
        hat_size_name: 'Large',
        hat_condition_name: 'Large',
        hat_type_name: 'Large',
        hat_color_name: 'Large',
      },
    },
    {
      attributes:
      {
        id: 0,
        image: HAT6_IMAGE,
        title: 'Orange Trilby Hat',
        description: 'Go full throttle with this modern five-panel baseball cap...',
        price: '$ 240',
        hat_size_name: 'Large',
        hat_condition_name: 'Large',
        hat_type_name: 'Large',
        hat_color_name: 'Large',
      },
    },
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);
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
        'access-token': userData.headers['access-token'],
        'client': userData.headers.client,
        'uid': userData.headers.uid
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
          <ImageBackground imageStyle={{ borderRadius: verticalScale(8) }} style={[styles.mainListHatImageStyle]} source={HAT1_IMAGE} >
            <TouchableOpacity style={styles.touchlikeIconStyle} >
              <Image resizeMode="contain" style={styles.likeUnLikeImage} source={LIKE_IMAGE} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.touchlikeIconStyle} >
              <Image resizeMode="contain" style={styles.likeUnLikeImage} source={LIKE_IMAGE} />
            </TouchableOpacity>
          </ImageBackground>
           <View style={styles.contentSecondData}>
            <View style={{ paddingTop: verticalScale(10) }}>
              <Text numberOfLines={1} style={[styles.contentTitle, { width: '60%' }]}>{item?.attributes?.title}</Text>
              <Text numberOfLines={1} style={styles.contentDescription}>{item?.attributes?.description}</Text>
              <FlatList
                data={[
                  {
                    keyname: 'Size',
                    detail: item?.attributes?.hat_size_name,
                  },
                  {
                    keyname: 'Condition',
                    detail: item?.attributes?.hat_condition_name,
                  },
                  {
                    keyname: 'Style',
                    detail: item?.attributes?.hat_type_name,
                  },
                  {
                    keyname: 'Color',
                    detail: item?.attributes?.hat_color_name,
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
                    <Text style={styles.qtyTextStyle}>Qty: {2}</Text>
                </View>
            </View>
              <Text style={styles.priceTextStyle}>{item?.attributes?.price}</Text>
            </View>
          </View>
        </View>
      </View>
    )
  };
  function handleChangeAddress() {
    navigation.navigate("MyAddressScreen")
  }
  function handleCheckoutEdit() {
    navigation.navigate("OtherUserProfile", { data: params?.data })
  };
  function handleDefaultCard() {
    navigation.navigate("CardDetails")
  };
  function handleBankDetails() {
    navigation.navigate("BankAccountList")
  };
  return (
    <View style={{ flex: 1 }}>
      <SoldOrderDetailsScreen
        flatListRef={flatListRef}
        onViewRef={onViewRef}
        handleBankDetails={handleBankDetails}
        handleDefaultCard={handleDefaultCard}
        viewConfigRef={viewConfigRef}
        handleCheckoutEdit={handleCheckoutEdit}
        hatArray={hatArray}
        renderItem={handleHatListRenderItem}
        scrollX={scrollX}
        currentIndex={currentIndex}
        handleChangeAddress={handleChangeAddress}
      />
    </View>
  );
};
export default SoldOrderDetailsScreenView;
