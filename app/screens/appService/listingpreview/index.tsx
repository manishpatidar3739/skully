import React, { useContext, useEffect, useRef, useState } from "react";
import ListingPreviewView from "./components/listingpreview";
import {
  View,
  Image,
  Animated,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import styles from "./components/styles";
import { CLOSE_ICON, ICON_WARNING, LISTING_PREVIEW, ROCKET_IMAGE, SKULLY_LOGO } from "../../../theme/constantImages";
import { UserContext } from "../../../utils/UserContext";
import { StackActions, useIsFocused, useNavigation } from "@react-navigation/native";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import ImageLoader from "../../../components/ImageLoader/imageloader";
import Modal from "react-native-modal";
import Button from "../../../components/Button";
import { Text } from "react-native";
import strings from "../../../components/locales";
import { verticalScale } from "../../../utils/scale";
import { colors } from "../../../theme/colors";
import Dropdown from "../../../components/dropdown";
import RNTextInput from "../../../components/Input/RNTextInput";
import { fonts } from "../../../theme/Fonts";
import AsyncStorage from "@react-native-async-storage/async-storage";


const ListingPreview = (props: any) => {
  const params = props?.route?.params
  const navigation: any = useNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showShippingModal, setShowShippingModal] = useState(false);
  const [bestPracticesModal, setBestPracticesModal] = useState(false);
  const [modalItemFullFilled, setModalItemFullFilled] = useState(false);
  const [sellerHatDetail, setSellerHatDetail] = useState<any>({});
  const [saleHatDetail, setSaleHatDetail] = useState<any>({});
  const [shippingID, setShippingID] = useState<any>({});
  const [trackingID, setTrackingID] = useState<any>('');
  const { userData, setUserData }: any = useContext(UserContext);
  const isFocused = useIsFocused();
  const [hatDetail, setHatDetail] = useState<any>([]);

  const [imageArray, setImageArray] = useState([]);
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
          {saleHatDetail?.attributes?.fullfillment_status == 'fullfilled' ?
            <View style={{ backgroundColor: '#FDA9A94D', zIndex: 9999, position: 'absolute', left: 0, right: verticalScale(0), bottom: 0, top: 0, alignItems: 'center', justifyContent: 'center' }} >
              <View style={styles.statusTextViewStyle}>
                <Text style={styles.statusTextStyle}>{'Sold'}</Text>
              </View>
            </View> :
            <></>
          }
          <View key={index} style={styles.imageSliderContainer}>
            <ImageLoader mainImageStyle={styles.imageSliderContainer} source={{ uri: item?.url }} />
          </View>
        </TouchableOpacity>
    );
  };

  useEffect(() => {
    handleList();
  }, [isFocused]);

  async function handleList() {
    setIsLoading(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        if (params?.isSales) {
          const res = await apiCall('GET', apiEndPoints.SALE_HAT_SHOW + `${params?.data?.attributes?.item_id}/sales/${params?.data?.id}`, null, header);
          if (res.status == 200) {
            console.log("🚀 ~ handleList ~ res:", res)
            setIsLoading(false);
            setImageArray(res?.data?.data?.attributes?.item_picture_urls)
            setSaleHatDetail(res?.data?.data);
            const outputArray = [
              res?.data?.data?.attributes?.item_color_name && { keyname: "Color", detail: res?.data?.data?.attributes?.item_color_name },
              res?.data?.data?.attributes?.item_size_name && { keyname: "Size", detail: res?.data?.data?.attributes?.item_size_name },
              res?.data?.data?.attributes?.item_condition_name && { keyname: "Condition", detail: res?.data?.data?.attributes?.item_condition_name },
              res?.data?.data?.attributes?.item_type_name && { keyname: "Style", detail: res?.data?.data?.attributes?.item_type_name },
              res?.data?.data?.attributes?.item_brand_name && { keyname: "Brand", detail: res?.data?.data?.attributes?.item_brand_name },
              res?.data?.data?.attributes?.quantity && { keyname: "Quantity", detail: res?.data?.data?.attributes?.quantity },
            ];
            const filteredArray = outputArray.filter(item => {
              return item !== false && item !== undefined && item !== null;
            });
            setHatDetail(filteredArray);
          }
        } else {
          const res = await apiCall('GET', apiEndPoints.SELLER_HAT_SHOW + params?.data?.id, null, header);
          if (res.status == 200) {
            setIsLoading(false);
            setImageArray(res?.data?.data?.attributes?.pictures)
            setBestPracticesModal(res?.data?.data?.attributes?.uploaded_by?.read_shipping_best_practices)
            setSellerHatDetail(res?.data?.data);
            const outputArray = [
              res?.data?.data?.attributes?.hat_color_name && { keyname: "Color", detail: res?.data?.data?.attributes?.hat_color_name },
              res?.data?.data?.attributes?.hat_size_name && { keyname: "Size", detail: res?.data?.data?.attributes?.hat_size_name },
              res?.data?.data?.attributes?.hat_condition_name && { keyname: "Condition", detail: res?.data?.data?.attributes?.hat_condition_name },
              res?.data?.data?.attributes?.hat_type_name && { keyname: "Style", detail: res?.data?.data?.attributes?.hat_type_name },
              res?.data?.data?.attributes?.item_brand_name && { keyname: "Brand", detail: res?.data?.data?.attributes?.item_brand_name },
            ];
            const filteredArray = outputArray.filter(item => {
              return item !== false && item !== undefined && item !== null;
            });
            setHatDetail(filteredArray);
          }
        }
      } catch (error: any) {
        setIsLoading(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleFullFillItem(params: any) {
    setModalItemFullFilled(true);
  };

  async function handleConfirmFullFillment() {
    const header = {
      "Content-Type": "multipart/form-data",
      'access-token': userData?.headers['access-token'],
      'client': userData?.headers?.client,
      'uid': userData?.headers?.uid
    }

    setIsLoading(true);
    try {
      const data = {
        "sale": {
          "shipping_provider_id": shippingID?.id,
          "tracking_number": trackingID
        }
      }
      ///api/v1/seller/hats/   :hat_id/sales/:id
      const res = await apiCall('PUT', apiEndPoints.UPDATE_PROVIDER_TRACKING_ID + saleHatDetail?.attributes?.item_id + "/sales/" + params?.data?.id, data, header);
      if (res.status == 200) {
        setIsLoading(false);
        setModalItemFullFilled(false);
        handleList();
      }
    } catch (error: any) {
      setIsLoading(false);
      showCustomAlertMessage('Error', error.errors[0], 'danger');
    }

  };

  function handleSalesReceipt() {
    navigation.navigate("SoldOrderDetails", { data: saleHatDetail })
  };

  async function handleConfirmPublish() {
    const header = {
      "Content-Type": "multipart/form-data",
      'access-token': userData?.headers['access-token'],
      'client': userData?.headers?.client,
      'uid': userData?.headers?.uid
    }
    setIsLoading(true);
    try {
      const data = {
        "hat": {
          "publish_status": "published"
        }
      }
      const res = await apiCall('PUT', apiEndPoints.UPDATE_PUBLISH_HAT + params?.data?.id, data, header);
      if (res.status == 200) {
        setIsLoading(false);
        if (bestPracticesModal) {
          navigation.navigate("Sell")
          setShowShippingModal(false);
        } else {
          setShowShippingModal(true);
        }
      }
    } catch (error: any) {
      setIsLoading(false);
      showCustomAlertMessage('Error', error.errors[0], 'danger');
    }
  };


  function handleModalClose() {
    setShowShippingModal(false)
    navigation.navigate("Sell")
  };
  async function handleBestShippingClose() {
    const header = {
      "Content-Type": "multipart/form-data",
      'access-token': userData?.headers['access-token'],
      'client': userData?.headers?.client,
      'uid': userData?.headers?.uid
    }
    const params = { read_shipping_best_practices: true }
    try {
      const res = await apiCall('PUT', apiEndPoints.USER_SIGNUP, params, header);
      if (res.status == 200) {
        await AsyncStorage.setItem('userData', JSON.stringify(res));
        await setUserData(res);
        setShowShippingModal(false)
        navigation.navigate("Sell");
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', error.errors[0], 'danger');
    }
  };

  const transformedArray = saleHatDetail?.attributes?.shipping_providers.map((item: any) => ({
    value: item?.id,
    name: item?.attributes?.name,
  }));

  function handleShippingProvider(value: any) {
    const result = saleHatDetail?.attributes?.shipping_providers.filter((item: any) => {
      return item.attributes.name === value?.name && item.id === value?.value;
    });
    setShippingID(result[0])
  }

  function handleTrackingID(params: any) {
    setTrackingID(params)
  }

  return (
    <View style={{ flex: 1 }}>
      <ListingPreviewView
        renderItem={renderItem}
        viewConfigRef={viewConfigRef}
        onViewRef={onViewRef}
        imageArray={imageArray}
        saleHatDetail={saleHatDetail}
        scrollX={scrollX}
        flatListRef={flatListRef}
        currentIndex={currentIndex}
        handleSalesReceipt={handleSalesReceipt}
        sellerHatDetail={sellerHatDetail}
        hatDetail={hatDetail}
        params={params}
        handleConfirmPublish={handleConfirmPublish}
        handleFullFillItem={handleFullFillItem}
      />

      <Modal
        isVisible={modalItemFullFilled}
      >
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
          <View style={styles.modalMainContainer}>
            <View style={styles.firstModalContainer}>
              <TouchableOpacity onPress={() => { setModalItemFullFilled(false), setShippingID({}), setTrackingID('') }}>
                <Image style={styles.crossImageStyle} source={CLOSE_ICON} />
              </TouchableOpacity>
            </View>
            <View style={styles.modalSecondContainer}>
              <Text style={styles.confirmationText}>{strings.fullfillItemLabel}</Text>

              <Dropdown
                dropDownMainStyle={styles.dropdownContainer}
                dropDownLabelText={'Shipping Provider'}
                placeholder={'Shipping Provider'}
                renderSelectedItem={(value: any) => handleShippingProvider(value)}
                labelField={"name"}
                isDropDownText={false}
                data_list={transformedArray}
                isMultiple={false}
              />

              <RNTextInput
                textName={strings.trackingIDLabel}
                editable={true}
                placeholder="Tracking ID"
                // keyboardType="number-pad"
                showLeftImage={true}
                autoCapitalize="none"
                notValidWithFormik={true}
                onChangeText={(e) => handleTrackingID(e)}
                textStylelabel={{ color: colors.commonGreyColor }}
                containerStyle={{ width: verticalScale(250) }}
                textInputContainer={{ color: colors.blackCommonColor, borderColor: 'red' }}
              />

              <View style={{ width: '100%', alignItems: 'center', marginVertical: verticalScale(20) }}>
                <Button
                  buttonText={strings.confirmLabel}
                  buttonType={'primary'}
                  loading={shippingID && trackingID ? false : true}
                  isButtonDisabled={shippingID && trackingID ? false : true}
                  onPress={() => handleConfirmFullFillment()}
                  style={{ width: verticalScale(250) }}
                />
              </View>

            </View>
          </View>
        </TouchableWithoutFeedback>

      </Modal>

      <Modal
        isVisible={showShippingModal}
      >
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
          <View style={[styles.modalMainContainer, { height: verticalScale(370) }]}>
            <View style={styles.firstModalContainer}>
              <TouchableOpacity onPress={() => handleModalClose()}>
                <Image style={styles.crossImageStyle} source={CLOSE_ICON} />
              </TouchableOpacity>
            </View>
            <View style={[styles.modalSecondContainer, { paddingHorizontal: verticalScale(70) }]}>
              <Image style={styles.rocketImageStyle} source={SKULLY_LOGO} />
              <Text style={styles.bestShippingText}>Best Shipping Practices</Text>
              <Text style={styles.shppingDecription}>
                Use a small box when shipping your hat to ensure safe and secure travel.
              </Text>
              <Text style={styles.shppingDecription}>
                Fill the hat with packing material to maintain its shape during transit.
              </Text>
              <TouchableOpacity onPress={() => handleBestShippingClose()}>
                <Text style={styles.dontShowAgainText}>Don't show again</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>

      </Modal>

    </View>
  );
};
export default ListingPreview;
