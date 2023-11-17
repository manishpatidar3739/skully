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
import { useIsFocused, useNavigation } from "@react-navigation/native";
import Modal from "react-native-modal";
import { colors } from "../../../theme/colors";
import { verticalScale } from "../../../utils/scale";
import { fonts } from "../../../theme/Fonts";
import strings from "../../../components/locales";
import { UserContext } from "../../../utils/UserContext";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { apiCall } from "../../../utils/httpClient";
import apiEndPoints from "../../../utils/apiEndPoints";
import { BUTTON_LOADER, CART_PREPARING } from "../../../theme/lottiejson";
import AnimatedLottieView from "lottie-react-native";
import ImageLoader from "../../../components/ImageLoader/imageloader";
import { useAuth } from "../../../contexts/Auth";

const ContentDetail = (props: any) => {
  const params = props?.route?.params?.data
  const navigation: any = useNavigation();
  const isFocused = useIsFocused();
  const { userData, productData, setProductData, setIsGuest }: any = useContext(UserContext);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sellerInfoModal, setSellerInfoModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [contentData, setContentData] = useState<any>({});
  const [hatDetail, setHatDetail] = useState<any>([]);
  const [purchaseReceiptList, setPurchaseReceiptList] = useState<any>([]);
  const [favourite, setFavourite] = useState(false);
  const [imageArray, setImageArray] = useState([]);
  const scrollX = new Animated.Value(0);
  const { authData } = useAuth();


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
          {contentData?.attributes?.available ? 
            <></>:
            <View style={{ backgroundColor: '#FDA9A94D', zIndex: 9999, position: 'absolute', left: 0, right: verticalScale(30), bottom: 0, top: 0, alignItems: 'center', justifyContent: 'center' }} >
              <View style={styles.statusTextViewStyle}>
                <Text style={styles.statusTextStyle}>{'Sold'}</Text>
              </View>
            </View>}
          <View key={index} style={styles.imageSliderContainer}>
            <ImageLoader mainImageStyle={styles.imageSliderContainer} source={{ uri: item?.url }} />
          </View>
        </TouchableOpacity>
    );
  };

  function handleBack() {
    navigation.goBack();
  };

  function handleSellerInfo() {
    setSellerInfoModal(true);
  };

  function handleSellerProfile() {
    if (authData) {
      navigation.navigate("OtherUserProfile", { data: contentData, navigation_type: 'fromContentDetail' })
    } else {
      // setIsGuest(true)
      navigation.navigate("Guest")

    }
  };

  useEffect(() => {
    handleDetails()
    handleCount()
  }, [isFocused]);

  async function handleCount() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.HOME_LIST, null, header);
        if (res.status == 200) {
          setProductData(res?.data?.data?.my_cart_items_count)
        }
      } catch (error: any) {
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }


  async function handleDetails() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res: any = await apiCall('GET', apiEndPoints.CONTENT_DETAIL + params?.id, null, header);
        if (res.status == 200) {
          setIsLoading(false);
          setImageArray(res?.data?.data?.attributes?.pictures)
          setContentData(res?.data?.data)
          const outputArray = [
            res?.data?.data?.attributes?.hat_color_name && { keyname: "Color", detail: res?.data?.data?.attributes?.hat_color_name },
            res?.data?.data?.attributes?.hat_size_name && { keyname: "Size", detail: res?.data?.data?.attributes?.hat_size_name },
            res?.data?.data?.attributes?.hat_condition_name && { keyname: "Condition", detail: res?.data?.data?.attributes?.hat_condition_name },
            res?.data?.data?.attributes?.hat_type_name && { keyname: "Style", detail: res?.data?.data?.attributes?.hat_type_name },
            res?.data?.data?.attributes?.hat_brand_name && { keyname: "Brand", detail: res?.data?.data?.attributes?.hat_brand_name },
            res?.data?.data?.attributes?.available_quantity && { keyname: "Available quantity", detail: res?.data?.data?.attributes?.available_quantity },
          ];
          const filteredArray = outputArray.filter(item => {
            return item !== false && item !== undefined && item !== null;
          });
          setHatDetail(filteredArray);
          setFavourite(res?.data?.data?.attributes?.is_liked)
          setIsAddedToCart(res?.data?.data?.attributes?.in_cart);
          setIsLoading(false);
        }
        const purchaseReceiptRes = await apiCall('GET', apiEndPoints.PURCHASE_RECEIPT_LIST  + `${params?.id}/sales` , null, header);
        console.log("PURCHASE_RECEIPT_LIST purchaseReceiptRes:", purchaseReceiptRes)

        if (purchaseReceiptRes.status == 200) {
          setIsLoading(false)
          setPurchaseReceiptList(purchaseReceiptRes?.data?.data)
        }
      } catch (error: any) {
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }


  }


  function handleFvrtContent(id: any, isLiked: any) {
    if (authData) {
      setFavourite(!favourite);
      handleLikeDislike(id, isLiked);
    } else {
      // setIsGuest(true)
      navigation.navigate("Guest")

    }
  }
  async function handleLikeDislike(id: any, isLiked: any) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        if (isLiked) {
          await apiCall('POST', apiEndPoints.LIKE_DISLIKE_HAT + `${id}` + "/like", null, header);
        } else {
          await apiCall('PUT', apiEndPoints.LIKE_DISLIKE_HAT + `${id}` + "/dislike", null, header);
        }
      } catch (error: any) {
        setIsLoading(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };


  async function handleAddToCart() {
    if (authData) {
      setIsAddingToCart(true);
      setTimeout(() => {
        setIsAddingToCart(false);
      }, 2000);
      try {
        const header = {
          'Content-Type': 'application/json',
          'access-token': userData?.headers['access-token'],
          'client': userData?.headers?.client,
          'uid': userData?.headers?.uid
        }
        try {
          const res = await apiCall('POST', apiEndPoints.ADD_TO_CART + contentData?.id, null, header);
          if (res.status == 200) {
            handleCount()
            showCustomAlertMessage('Success', 'Item has been added to your cart', 'success')
            setIsAddedToCart(res?.data?.data?.attributes?.in_cart);
            setIsLoading(false);
          }
        } catch (error: any) {
          showCustomAlertMessage('Error', error.errors[0], 'danger');
        }
      } catch (error: any) {
        // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    } else {
      navigation.navigate("Guest")
      // setIsGuest(true)
    }
  }

  async function handleBuyNow() {
    if (authData) {
      try {
        const header = {
          'Content-Type': 'application/json',
          'access-token': userData?.headers['access-token'],
          'client': userData?.headers?.client,
          'uid': userData?.headers?.uid
        }
        try {
          const res = await apiCall('POST', apiEndPoints.ADD_TO_CART + contentData?.id, null, header);
          if (res.status == 200) {
            setIsAddedToCart(res?.data?.data?.attributes?.in_cart);
            setIsLoading(false);
            navigation.navigate('Checkout', { data: contentData?.attributes?.uploaded_by })
          }
        } catch (error: any) {
          showCustomAlertMessage('Error', error.errors[0], 'danger');
        }
      } catch (error: any) {
        // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    } else {
      // setIsGuest(true)
      navigation.navigate("Guest")
    }

  };


  function handleGoToCart() {
    if (authData) {
    navigation.navigate("CartScreen")
    }else {
      // setIsGuest(true);
      navigation.navigate("Guest")
    }
  };


  function handlePurchaseReceipt() {
    navigation.navigate("PurchaseSoldSeeAll", { data: purchaseReceiptList, title: 'Purchase List', status: 'isPurchase' })
  };

  return (
    <View style={{ flex: 1 }}>
      {isAddingToCart &&
        <Modal
          isVisible={isAddingToCart}
          style={{ alignSelf: 'center' }}
        >
          <AnimatedLottieView
            source={BUTTON_LOADER}
            autoPlay
            style={{ width: 70, height: 70 }}
            loop
          />
        </Modal>
      }
      <ContentDetailView
        handleGoToCart={handleGoToCart}
        isAddedToCart={isAddedToCart}
        handleAddToCart={handleAddToCart}
        handleSellerInfo={handleSellerInfo}
        handleBack={handleBack}
        renderItem={renderItem}
        viewConfigRef={viewConfigRef}
        onViewRef={onViewRef}
        handleBuyNow={handleBuyNow}
        purchaseReceiptList={purchaseReceiptList}
        imageArray={imageArray}
        scrollX={scrollX}
        handlePurchaseReceipt={handlePurchaseReceipt}
        params={params}
        isLoading={isLoading}
        contentData={contentData}
        flatListRef={flatListRef}
        currentIndex={currentIndex}
        productData={productData}
        favourite={favourite}
        handleSellerProfile={handleSellerProfile}
        handleFvrtContent={handleFvrtContent}
        hatDetail={hatDetail}
      />
      <Modal
        isVisible={sellerInfoModal}
        onBackdropPress={() => setSellerInfoModal(false)}
        style={{ margin: 0, justifyContent: 'flex-end' }}
      >
        <View style={styles.modalContain}>
          <View style={styles.sellerModalMainContainer}>

            <View style={[styles.firstModalContainer, { flex: 0.8 }]}>
              <View style={{ flex: 2.2 }}>
                <TouchableOpacity onPress={() => setSellerInfoModal(false)}>
                  <Image style={styles.infoImageStyle} source={BACK_ICON} />
                </TouchableOpacity>
              </View>
              <View style={{ flex: 3.8 }}>
                <Text style={{ fontFamily: fonts.heavy, color: colors.commonWhiteColor, fontSize: verticalScale(20) }}>{strings.sellerPolicyLabel}</Text>
              </View>
            </View>
            <View style={{ flex: 5.2, paddingHorizontal: verticalScale(20) }}>
              <Text style={[styles.sellerInfoDescription, { textAlign: contentData?.attributes?.seller_policy ? 'left' : 'center' }]}>
                {contentData?.attributes?.seller_policy ? contentData?.attributes?.seller_policy : "There is no seller policy"}
              </Text>
            </View>
          </View>
        </View></Modal>


    </View>
  );
};
export default ContentDetail;
