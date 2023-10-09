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
import { CLOSE_ICON, LISTING_PREVIEW } from "../../../theme/constantImages";
import { UserContext } from "../../../utils/UserContext";
import { useIsFocused } from "@react-navigation/native";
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


const ListingPreview = (props: any) => {
  const params = props?.route?.params
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [modalItemFullFilled, setModalItemFullFilled] = useState(false);
  const [sellerHatDetail, setSellerHatDetail] = useState<any>({});
  const { userData }: any = useContext(UserContext);
  const isFocused = useIsFocused();
  const [hatDetail, setHatDetail] = useState<any>([]);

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
            <ImageLoader mainImageStyle={styles.imageSliderContainer} source={{ uri: sellerHatDetail?.attributes?.picture_url }} />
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
        'access-token': userData.headers['access-token'],
        'client': userData.headers.client,
        'uid': userData.headers.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.SELLER_HAT_SHOW + params?.data?.id, null, header);
        if (res.status == 200) {
          setIsLoading(false);
          setSellerHatDetail(res?.data?.data);

          const outputArray = [
            res?.data?.data?.attributes?.hat_color_name && { keyname: "Color", detail: res?.data?.data?.attributes?.hat_color_name },
            res?.data?.data?.attributes?.hat_size_name && { keyname: "Size", detail: res?.data?.data?.attributes?.hat_size_name },
            res?.data?.data?.attributes?.hat_condition_name && { keyname: "Condition", detail: res?.data?.data?.attributes?.hat_condition_name },
            res?.data?.data?.attributes?.hat_type_name && { keyname: "Style", detail: res?.data?.data?.attributes?.hat_type_name },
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
  function handleConfirmFullFillment() {
    setModalItemFullFilled(false);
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
        sellerHatDetail={sellerHatDetail}
        hatDetail={hatDetail}
        params={params}
        handleFullFillItem={handleFullFillItem}
      />


      <Modal
        isVisible={modalItemFullFilled}
      >
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={styles.modalMainContainer}>
          <View style={styles.firstModalContainer}>
            <TouchableOpacity onPress={() => setModalItemFullFilled(false)}>
              <Image style={styles.crossImageStyle} source={CLOSE_ICON} />
            </TouchableOpacity>
          </View>
          <View style={styles.modalSecondContainer}>
            <Text style={styles.confirmationText}>{strings.fullfillItemLabel}</Text>

            <Dropdown
              dropDownMainStyle={styles.dropdownContainer}
              dropDownLabelText={'Shipping Provider'}
              placeholder={'Shipping Provider'}
              renderSelectedItem={(value: any) => console.log("value", value)}
              labelField={"name"}
              isDropDownText={false}
              data_list={props.sizeData}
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
              textStylelabel={{ color: colors.commonGreyColor }}
              containerStyle={{ width: verticalScale(250) }}
              textInputContainer={{ color: colors.blackCommonColor,borderColor:'red' }}
            />

            <View style={{ width: '100%', alignItems: 'center', marginVertical: verticalScale(20) }}>
              <Button
                buttonText={strings.confirmLabel}
                buttonType={'primary'}
                onPress={() => handleConfirmFullFillment()}
                style={{ width: verticalScale(250) }}
              />
            </View>

          </View>
        </View>
        </TouchableWithoutFeedback>

      </Modal>

    </View>
  );
};
export default ListingPreview;
