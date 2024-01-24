import React, { useContext, useEffect, useRef, useState } from "react";
import {
  View,
  Image,
  Animated,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
} from 'react-native';
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import styles from "./components/styles";
import { CLOSE_ICON, ICON_WARNING, LISTING_PREVIEW, ROCKET_IMAGE } from "../../../theme/constantImages";
import { UserContext } from "../../../utils/UserContext";
import { useIsFocused, useNavigation } from "@react-navigation/native";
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
import ListPreviewUpdateView from "./components/listpreviewupdate";


const ListPreviewUpdate = (props: any) => {
  const params = props?.route?.params
  console.log("🚀 ~ ListPreviewUpdate ~ params:", params)
  const navigation: any = useNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showShippingModal, setShowShippingModal] = useState(false);
  const [modalItemFullFilled, setModalItemFullFilled] = useState(false);
  const [sellerHatDetail, setSellerHatDetail] = useState<any>({});
  const [shippingID, setShippingID] = useState<any>({});
  const [trackingID, setTrackingID] = useState<any>('');
  const { userData }: any = useContext(UserContext);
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
        const res = await apiCall('GET', apiEndPoints.SELLER_HAT_SHOW + params?.data?.id, null, header);
        if (res.status == 200) {
          setImageArray(res?.data?.data?.attributes?.pictures)
          setIsLoading(false);
          setSellerHatDetail(res?.data?.data);
          const outputArray = [
            res?.data?.data?.attributes?.hat_color_name && { keyname: "Color", detail: res?.data?.data?.attributes?.hat_color_name },
            res?.data?.data?.attributes?.hat_size_name && { keyname: "Size", detail: res?.data?.data?.attributes?.hat_size_name },
            res?.data?.data?.attributes?.hat_condition_name && { keyname: "Condition", detail: res?.data?.data?.attributes?.hat_condition_name },
            res?.data?.data?.attributes?.hat_type_name && { keyname: "Style", detail: res?.data?.data?.attributes?.hat_type_name },
            res?.data?.data?.attributes?.available_quantity && { keyname: "Available quantity", detail: res?.data?.data?.attributes?.available_quantity },
            res?.data?.data?.attributes?.hat_brand_name && { keyname: "Brand", detail: res?.data?.data?.attributes?.hat_brand_name },
            res?.data?.data?.attributes?.other && { keyname: "Other", detail: res?.data?.data?.attributes?.other },
          ];
          const filteredArray = outputArray.filter(item => {
            return item !== false && item !== undefined && item !== null;
          });
          setHatDetail(filteredArray);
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
      const res = await apiCall('PUT', apiEndPoints.UPDATE_PROVIDER_TRACKING_ID + sellerHatDetail?.id + "/sales", data, header);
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
        setShowShippingModal(true);
      }
    } catch (error: any) {
      setIsLoading(false);
      showCustomAlertMessage('Error', error.errors[0], 'danger');
    }
  };

  async function handleConfirmDelete() {
    const header = {
      "Content-Type": "multipart/form-data",
      'access-token': userData?.headers['access-token'],
      'client': userData?.headers?.client,
      'uid': userData?.headers?.uid
    }
    setIsLoading(true);
    try {
      const res = await apiCall('DELETE', apiEndPoints.UPDATE_PUBLISH_HAT + params?.data?.id, null, header);
      if (res.status == 200) {
        setIsLoading(false);
        navigation.goBack(null);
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

  const transformedArray = sellerHatDetail?.attributes?.shipping_providers.map((item: any) => ({
    value: item?.id,
    name: item?.attributes?.name,
  }));

  function handleShippingProvider(value: any) {
    const result = sellerHatDetail?.attributes?.shipping_providers.filter((item: any) => {
      return item.attributes.name === value?.name && item.id === value?.value;
    });
    setShippingID(result[0])
  }

  function handleTrackingID(params: any) {
    setTrackingID(params)
  }
  function handleEditButton() {
    navigation.navigate("CreateNewListing", { data: sellerHatDetail, navType: 'UpdateList' })
  }
  function handleDeleteListing() {
   Alert.alert(
    '',
    'Are you sure you want to delete listing?',
    [
      { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
      { text: 'Yes', onPress: () => handleConfirmDelete() },
    ],
    { cancelable: false }
  )
  }

  return (
    <View style={{ flex: 1 }}>
      <ListPreviewUpdateView
        renderItem={renderItem}
        viewConfigRef={viewConfigRef}
        onViewRef={onViewRef}
        handleDeleteListing={handleDeleteListing}
        imageArray={imageArray}
        scrollX={scrollX}
        flatListRef={flatListRef}
        currentIndex={currentIndex}
        sellerHatDetail={sellerHatDetail}
        hatDetail={hatDetail}
        handleEditButton={handleEditButton}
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
                keyboardType="number-pad"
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
          <View style={[styles.modalMainContainer, { height: verticalScale(280) }]}>
            <View style={styles.firstModalContainer}>
              <TouchableOpacity onPress={() => handleModalClose()}>
                <Image style={styles.crossImageStyle} source={CLOSE_ICON} />
              </TouchableOpacity>
            </View>
            <View style={[styles.modalSecondContainer, { paddingHorizontal: verticalScale(70) }]}>
              <Image style={styles.rocketImageStyle} source={ROCKET_IMAGE} />
              <Text style={styles.bestShippingText}>Best Shipping Practices</Text>
              <Text style={styles.shppingDecription}>
                Psum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled
              </Text>
              <TouchableOpacity onPress={() => handleModalClose()}>
                <Text style={styles.dontShowAgainText}>Don't show again</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>

      </Modal>

    </View>
  );
};
export default ListPreviewUpdate;
