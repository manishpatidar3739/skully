import React, { useContext, useEffect, useRef, useState } from "react";
import ContentDetailView from "./components/contentdetail";
import {
  View,
  Image,
  Animated,
  TouchableOpacity,
  Text,
} from 'react-native';
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import styles from "./components/styles";
import { BACK_ICON, LISTING_PREVIEW } from "../../../theme/constantImages";
import { useNavigation } from "@react-navigation/native";
import Modal from "react-native-modal";
import { colors } from "../../../theme/colors";
import { verticalScale } from "../../../utils/scale";
import { fonts } from "../../../theme/Fonts";
import strings from "../../../components/locales";
import { UserContext } from "../../../utils/UserContext";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { apiCall } from "../../../utils/httpClient";
import apiEndPoints from "../../../utils/apiEndPoints";

const ContentDetail = (props: any) => {
  const params = props?.route?.params?.data
  const navigation: any = useNavigation();
  const { userData }: any = useContext(UserContext);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sellerInfoModal, setSellerInfoModal] = useState(false);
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
  const onViewRef = React.useRef((viewableItems: any, changed: any) => {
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

  function handleBack() {
    navigation.goBack();
  }
  function handleSellerInfo() {
    setSellerInfoModal(true);
  }
  function handleSellerProfile() {
    navigation.navigate("OtherUserProfile")
  }


  useEffect(() => {
    handleDetails()
  }, [userData]);

  async function handleDetails() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData.headers['access-token'],
        'client': userData.headers.client,
        'uid': userData.headers.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.CONTENT_DETAIL + params?.id, null, header);
        console.log("CONTENT_DETAIL res:", res.data.data)
        if (res.status == 200) {
          setIsLoading(false);
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }
  return (
    <View style={{ flex: 1 }}>
      <ContentDetailView
        handleSellerInfo={handleSellerInfo}
        handleBack={handleBack}
        renderItem={renderItem}
        viewConfigRef={viewConfigRef}
        onViewRef={onViewRef}
        imageArray={imageArray}
        scrollX={scrollX}
        flatListRef={flatListRef}
        currentIndex={currentIndex}
        handleSellerProfile={handleSellerProfile}
      />

      <Modal
        isVisible={sellerInfoModal}
        style={{ margin: 0 }}
        onBackdropPress={() => setSellerInfoModal(false)}
      >
        <View style={styles.modalContain}>
          <View style={styles.sellerModalMainContainer}>

            <View style={styles.firstModalContainer}>
              <View style={{ flex: 2.2 }}>
                <TouchableOpacity onPress={() => setSellerInfoModal(false)}>
                  <Image style={styles.infoImageStyle} source={BACK_ICON} />
                </TouchableOpacity>
              </View>
              <View style={{ flex: 3.8 }}>
                <Text style={{ fontFamily: fonts.heavy, color: colors.commonWhiteColor, fontSize: verticalScale(20) }}>{strings.sellerInfoLabel}</Text>
              </View>
            </View>
            <View style={{ flex: 5.8, paddingHorizontal: verticalScale(20) }}>
              <Text style={styles.sellerInfoDescription}>
                simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing.
                Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in
              </Text>
            </View>
          </View>
        </View>
      </Modal>


    </View>
  );
};
export default ContentDetail;
