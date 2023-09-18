import React, { useRef, useState } from "react";
import { Animated, FlatList, Image, ImageBackground, Text, TouchableOpacity, View } from "react-native";
import { HAT1_IMAGE, LIKE_IMAGE } from "../../../theme/constantImages";
import styles from "./component/styles";
import { verticalScale } from "../../../utils/scale";
import CheckoutScreen from "./component/checkout";
import { colors } from "../../../theme/colors";
import { useNavigation } from "@react-navigation/native";

const CheckoutScreenView = (props: any) => {
  const [hatArray, setHatArray] = useState([1, 2, 3]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = new Animated.Value(0);
  const navigation:any = useNavigation();
  const flatListRef: any = useRef();
  const onViewRef = React.useRef((viewableItems: any, changed: any) => {
    const currentIndex: any = viewableItems.changed.length > 0 && viewableItems.changed[0].index;
    if (currentIndex >= 0) {
      setCurrentIndex(currentIndex);
    }
  });
  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 50 });

  function handleHatListRenderItem() {
    return (
      <View style={styles.listDataView}>
        <View style={styles.sliderContainer}>
          <ImageBackground imageStyle={{ borderRadius: verticalScale(8) }} style={[styles.mainListHatImageStyle]} source={HAT1_IMAGE} >
            <TouchableOpacity style={styles.touchlikeIconStyle} >
              <Image resizeMode="contain" style={styles.likeUnLikeImage} source={LIKE_IMAGE} />
            </TouchableOpacity>
          </ImageBackground>
          <View style={styles.contentSecondData}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={styles.contentTitle}>{'Orange Trilby Hat'}</Text>
              <Text style={styles.priceTextStyle}>{'$ 10.00'}</Text>
            </View>
            <Text numberOfLines={1} style={styles.contentDescription}>{'Go full throttle with this modern five-panel baseball cap...'}</Text>
            <FlatList
              data={[
                {
                  keyname: 'Size',
                  detail: 'Large',
                },
                {
                  keyname: 'Condition',
                  detail: 'Good',
                },
                {
                  keyname: 'Style',
                  detail: 'Vintage',
                },
                {
                  keyname: 'Color',
                  detail: 'Yellow',
                },
              ]}
              numColumns={2}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              columnWrapperStyle={{ alignItems: 'center', paddingTop: verticalScale(5), justifyContent: 'space-between', paddingRight: verticalScale(30) }}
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
        </View>
      </View>
    )
  };
  function handleChangeAddress() {
    navigation.navigate("MyAddressScreen")
  }

  return (
    <View style={{ flex: 1 }}>
      <CheckoutScreen
        flatListRef={flatListRef}
        onViewRef={onViewRef}
        viewConfigRef={viewConfigRef}
        hatArray={hatArray}
        renderItem={handleHatListRenderItem}
        scrollX={scrollX}
        currentIndex={currentIndex}
        handleChangeAddress={handleChangeAddress}
      />
    </View>
  );
};
export default CheckoutScreenView;
