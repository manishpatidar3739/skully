import React, { useState, useRef, useEffect } from 'react';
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
import { CLOSE_ICON, CROP_IMAGE, SEND_IMAGE } from '../../theme/constantImages';
import { DimensionsScale } from '../../theme/Dimensions';
import { fonts } from '../../theme/Fonts';
import { colors } from '../../theme/colors';
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import { BASEURL } from '../../services/config';
import ImageLoader from '../ImageLoader/imageloader';
import ImageCropPicker from "react-native-image-crop-picker";
import Button from '../Button';
import strings from '../locales';

const styles = StyleSheet.create({
  imageSliderContainer: {
    height: verticalScale(510),
    width: DimensionsScale.width
  },
  crossImageStyle: {
    width: verticalScale(18),
    height: verticalScale(18)
  },
  overlay: {
    position: 'absolute',
    right: 0,
    bottom: verticalScale(80),
    left: 0,
  },
  container: {
    height: verticalScale(530),
    width: DimensionsScale.width,
  },
  contentTxt: {
    fontSize: verticalScale(18),
    color: colors.commonWhiteColor,
    fontFamily: fonts.heavy,
    textAlign: 'center'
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
  handleCloseCropModal: any;
  handleSelectImage: any;
}
const CropSlider = (props: sliderInterface) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentItem, setCurrentItem] = useState();

  const [imageArr, setImageArr] = useState([]);


  const scrollX = new Animated.Value(0);
  const flatListRef: any = useRef();
  const onViewRef = React.useRef((viewableItems: any) => {
    setCurrentItem(viewableItems?.viewableItems[0]?.item)
    // eslint-disable-next-line no-shadow
    const currentIndex: any = viewableItems.changed.length > 0 && viewableItems.changed[0].index;
    if (currentIndex >= 0) {
      setCurrentIndex(currentIndex);
    }
  });
  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 50 });

  useEffect(() => {
    // Sort the array in ascending order based on the 'date' property
    const sortedArray = props?.imageArray?.sort((a: any, b: any) => {
      const dateA: any = new Date(`1970-01-01T${a.date}`);
      const dateB: any = new Date(`1970-01-01T${b.date}`);

      return dateA - dateB;
    });

    const transformedArray = sortedArray?.length > 0 && sortedArray.map((item: any, index: any) => (
      {
        image: item?.node?.image?.uri,
        type: item?.node?.image?.extension,
        id: index + 1,
      }
    )
    );
    setImageArr(transformedArray)
  }, [props])

  const handleCropImage = (uri: any, index: any) => {
    ImageCropPicker.openCropper({
      path: uri?.image,
      width: 800,
      height: 800,
      mediaType: 'photo'
    }).then(image => {
      const existingArray: any = [...imageArr];
      existingArray[index] = { image: image?.path }
      setImageArr(existingArray);
    });
  };

  const renderItem = (item: any, index: any) => {
    return (
      <View key={index} style={styles.imageSliderContainer}>
        <Image source={{ uri: item?.image }} style={{ height: Dimensions.get('window').width, width: Dimensions.get('window').width }} />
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
    );
  };




  return (
    <View style={styles.container}>

      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center' }}>
        <TouchableOpacity style={{ paddingHorizontal: verticalScale(0), paddingVertical: verticalScale(10) }} onPress={() => handleCropImage(currentItem, currentIndex)}>
          <Image style={{
            tintColor: 'white',
            width: verticalScale(25),
            height: verticalScale(25)
          }} source={CROP_IMAGE} />
        </TouchableOpacity>
        <TouchableOpacity style={{ paddingHorizontal: verticalScale(20), paddingVertical: verticalScale(10) }} onPress={props.handleCloseCropModal} >
          <Image style={[styles.crossImageStyle, { tintColor: 'white' }]} source={CLOSE_ICON} />
        </TouchableOpacity>
      </View>


      <View style={{ flex: 5 }}>
        <FlatList
          ref={flatListRef}
          onViewableItemsChanged={onViewRef.current}
          viewabilityConfig={viewConfigRef.current}
          data={imageArr}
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
          {imageArr?.length > 1 && imageArr?.map((image: any, imageIndex: any) => {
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
      <View style={{ flex: 1 }}>
        <TouchableOpacity onPress={() => props.handleSelectImage(imageArr)} style={{ position: 'absolute', right: 20, top: 20, backgroundColor: colors.primaryRedColor, height: verticalScale(55), width: verticalScale(55), alignItems: 'center', justifyContent: 'center', borderRadius: verticalScale(30) }}>
          <Image source={SEND_IMAGE} style={{ width: verticalScale(30), height: verticalScale(30), tintColor: 'white' }} />
        </TouchableOpacity>
      </View>


    </View>
  );
};

export default CropSlider;
