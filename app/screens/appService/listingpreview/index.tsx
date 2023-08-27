import React, { useRef, useState } from "react";
import ListingPreviewView from "./components/listingpreview";
import {
  View,
  Image,
  Animated,
  TouchableOpacity,
} from 'react-native';
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import styles from "./components/styles";
import { LISTING_PREVIEW } from "../../../theme/constantImages";
import { BASEURL } from "../../../services/config";
const ListingPreview = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const [imageArray, setImageArray] = useState([
    {
      id: 0,
      image: LISTING_PREVIEW
    },
    {
      id: 1,
      image: LISTING_PREVIEW
    },
    {
      id: 2,
      image: LISTING_PREVIEW
    }
  ]);
  const scrollX = new Animated.Value(0);
  const flatListRef: any = useRef();
  const onViewRef = React.useRef((viewableItems: any,changed:any) => {
    console.log("🚀 ~ file: index.tsx:34 ~ onViewRef ~ changed:", changed)
    const currentIndex: any = viewableItems.changed.length > 0 && viewableItems.changed[0].index;
    if (currentIndex >= 0) {
      setCurrentIndex(currentIndex);
    }
  });
  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 50 });

  const renderItem = (item: any, index: any) => {
    return (
      isLoading ?
        <SkeletonPlaceholder borderRadius={0}>
          <TouchableOpacity>
            <View key={index} style={styles.imageSliderContainer}>
              <View style={styles.imageSliderContainer} />
              <View style={styles.overlay}>
              </View>
            </View>
          </TouchableOpacity>
        </SkeletonPlaceholder>
        :
        <TouchableOpacity>
          <View key={index} style={styles.imageSliderContainer}>
            <Image
              source={item.image}
              style={styles.imageSliderContainer}
            />
          </View>
        </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <ListingPreviewView
        renderItem={renderItem}
        viewConfigRef={viewConfigRef}
        onViewRef={onViewRef}
        imageArray={imageArray}
        scrollX={scrollX}
        flatListRef={flatListRef}
        currentIndex={currentIndex}
      />
    </View>
  );
};
export default ListingPreview;
