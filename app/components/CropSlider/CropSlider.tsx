import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  Dimensions,
  Image,
  Animated,
  Text,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { verticalScale } from '../../utils/scale';
import { HAT_SLIDER } from '../../theme/constantImages';
import { DimensionsScale } from '../../theme/Dimensions';
import { fonts } from '../../theme/Fonts';
import { colors } from '../../theme/colors';
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import { BASEURL } from '../../services/config';
import ImageLoader from '../ImageLoader/imageloader';

const styles = StyleSheet.create({
  imageSliderContainer: {
    height: verticalScale(510),
    width: DimensionsScale.width
  },
  overlay: {
    position: 'absolute',
    right: 0,
    bottom: verticalScale(0),
    left: 0,
  },
  container: {
    height: verticalScale(510),
    width: DimensionsScale.width,
  },
  contentTxt: {
    fontSize: verticalScale(18),
    color: colors.commonWhiteColor,
    fontFamily: fonts.heavy,
    textAlign:'center'
  },
  contentTxt2: {
    fontSize: verticalScale(15),
    color: colors.commonWhiteColor,
    fontFamily: fonts.light,
  },
  indicatorContainer: {
    height: 10,
    width: '100%',
    position: 'absolute',
    flexDirection: 'row',
    bottom: verticalScale(5),
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  gradientContainer: {
    width: '100%',
    // height: 160,
  },
});

interface sliderInterface {
  imageArray: any;
}
const CropSlider = (props: sliderInterface) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = new Animated.Value(0);
  const flatListRef: any = useRef();
  const onViewRef = React.useRef((viewableItems: any) => {
    // eslint-disable-next-line no-shadow
    const currentIndex: any = viewableItems.changed.length > 0 && viewableItems.changed[0].index;
    if (currentIndex >= 0) {
      setCurrentIndex(currentIndex);
    }
  });
  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 50 });

  const renderItem = (item: any, index: any) => {
    console.log(item?.node?.image?.uri)
    return (
        <TouchableOpacity >
          <View key={index} style={styles.imageSliderContainer}>
        <Image source={{ uri: item?.node?.image?.uri }} style={{ height: Dimensions.get('window').width, width: Dimensions.get('window').width }} />
              <ImageLoader mainImageStyle={styles.imageSliderContainer} source={{ uri: item?.node?.image?.uri  }} />
            <View style={styles.overlay}>
              <LinearGradient colors={[
                'rgba(0, 0, 0, 0.01)',
                'rgba(0, 0, 0, 0.7)',
                'rgba(0, 0, 0, 0.7)']
              }>
                <View style={{ paddingHorizontal: verticalScale(20), paddingVertical: verticalScale(35) }}>
                  <Text numberOfLines={1} style={styles.contentTxt2}>
                  </Text>
                </View>
              </LinearGradient>
            </View>
          </View>
        </TouchableOpacity>
    );
  };
  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={viewConfigRef.current}
        data={props.imageArray.length > 0 ? props?.imageArray : [{}]}
        renderItem={({ item, index }) => renderItem(item, index)}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        onScroll={Animated.event(
          [
            {
              nativeEvent: {
                contentOffset: {
                  x: scrollX,
                },
              },
            },
          ],
          { useNativeDriver: false },
        )}
      />
      <View style={styles.indicatorContainer}>
        {props.imageArray?.map((image: any, imageIndex: any) => {
          return (
            <View
              key={imageIndex}
              style={{
                height: currentIndex === imageIndex ? 8 : 6,
                margin: 4,
                width: currentIndex === imageIndex ? 8 : 6,
                borderRadius: 5,
                backgroundColor: '#ffffff',
                opacity: currentIndex === imageIndex ? 2 : 0.6,
                bottom: 5
              }}
            />
          );
        })}
      </View>
    </View>
  );
};

export default CropSlider;
