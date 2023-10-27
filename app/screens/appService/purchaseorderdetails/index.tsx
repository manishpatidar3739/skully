import React, { useContext, useEffect, useRef, useState } from "react";
import { Alert, Animated, FlatList, Image, ImageBackground, Linking, Platform, Text, TouchableOpacity, View } from "react-native";
import { HAT1_IMAGE, HAT2_IMAGE, HAT6_IMAGE, LIKE_IMAGE, UN_LIKE_IMAGE } from "../../../theme/constantImages";
import styles from "./component/styles";
import { verticalScale } from "../../../utils/scale";
import PurchaseOrderDetails from "./component/purchaseorderdetails";
import { colors } from "../../../theme/colors";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { BASEURL } from "../../../services/config";
import RNFS from 'react-native-fs';
import { PERMISSIONS, RESULTS, check, request } from "react-native-permissions";
import DeviceInfo from "react-native-device-info";
import strings from "../../../components/locales";

const PurchaseOrderDetailsView = (props: any) => {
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
          <ImageBackground imageStyle={{ borderRadius: verticalScale(8) }} style={[styles.mainListHatImageStyle]} source={HAT2_IMAGE} >
            <TouchableOpacity style={styles.touchlikeIconStyle} >
              <Image resizeMode="contain" style={styles.likeUnLikeImage} source={LIKE_IMAGE} />
            </TouchableOpacity>
            <Image resizeMode="contain" style={styles.likeUnLikeImage} source={LIKE_IMAGE} />
          </ImageBackground>
          <View style={styles.contentSecondData}>
            <View style={{ paddingTop: verticalScale(10) }}>
              <Text numberOfLines={1} style={[styles.contentTitle, { width: '50%' }]}>{item?.attributes?.title}</Text>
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
                  <Text style={styles.qtyTextStyle}>Qty: {item?.attributes?.item_quantity_in_cart}</Text>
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

  const version: any = DeviceInfo.getSystemVersion();

  async function handleDownloadInvoice() {
    if (Platform.OS === 'android') {
      request(version > 12 ? PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE).then((result) => {
        check(version > 12 ? PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE)
          .then((result) => {
            switch (result) {
              case RESULTS.UNAVAILABLE:
                console.log('This feature is not available (on this device / in this context)');
                break;
              case RESULTS.DENIED:
                Alert.alert(
                  strings.photoLibraryLabel || "",
                  strings.photoLibraryDescriptionLabel || "",
                  [
                    { text: strings.cancelLabel, style: 'cancel' },
                    { text: strings.openSettings, onPress: openSettings },
                  ]
                );
                break;
              case RESULTS.LIMITED:
                console.log('The permission is limited: some actions are possible');
                break;
              case RESULTS.GRANTED:
                handleDownload();
                break;
              case RESULTS.BLOCKED:
                Alert.alert(
                  strings.cameraLibraryLabel || "",
                  strings.cameraLibraryDescriptionLabel || "",
                  [
                    { text: strings.cancelLabel, style: 'cancel' },
                    { text: strings.openSettings, onPress: openSettings },
                  ]
                );
                break;
            }
          })
          .catch((error) => {
            console.log("error", error);
          });
      });
    } else if (Platform.OS === 'ios') {
      request(PERMISSIONS.IOS.PHOTO_LIBRARY).then((result) => {
        check(PERMISSIONS.IOS.PHOTO_LIBRARY)
          .then((result) => {
            switch (result) {
              case RESULTS.UNAVAILABLE:
                Alert.alert(
                  strings.photoLibraryLabel || "",
                  strings.photoLibraryDescriptionLabel || "",
                  [
                    { text: strings.cancelLabel, style: 'cancel' },
                    { text: strings.openSettings, onPress: openSettings },
                  ]
                );
                break;
              case RESULTS.DENIED:
                Alert.alert(
                  strings.photoLibraryLabel || "",
                  strings.photoLibraryDescriptionLabel || "",
                  [
                    { text: strings.cancelLabel, style: 'cancel' },
                    { text: strings.openSettings, onPress: openSettings },
                  ]
                );
                break;
              case RESULTS.LIMITED:
                request(PERMISSIONS.IOS.PHOTO_LIBRARY).then((result) => {
                  if (result == 'limited') {
                    handleDownload();
                  }
                });
                break;
              case RESULTS.GRANTED:
                handleDownload();
                console.log('The permission is granted');
                break;
              case RESULTS.BLOCKED:
                Alert.alert(
                  strings.photoLibraryLabel || "",
                  strings.photoLibraryDescriptionLabel || "",
                  [
                    { text: strings.cancelLabel, style: 'cancel' },
                    { text: strings.openSettings, onPress: openSettings },
                  ]
                );
                break;
            }
          })
          .catch((error) => {
            console.log("error", error);
          });
      });
    }
  }

  const openSettings = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:');
    } else {
      Linking.openSettings();
    }
  };

  const handleDownload = () => {
    const randomFourDigitNumber = Math.floor(1000 + Math.random() * 9000);
    if (Platform.OS == 'ios') {
      // Path to the directory where you want to create the folder
      const directoryPath = RNFS.DocumentDirectoryPath + '/Skully';
      const filePath = `${directoryPath}/${randomFourDigitNumber}.pdf `;
      const invoiceContent = 'Invoice content goes here...';
      // Use RNFS.mkdir() to create the folder
      RNFS.mkdir(directoryPath)
        .then(() => {
          RNFS.writeFile(filePath, invoiceContent, 'utf8')
            .then((success: any) => {
              if (success) {
                console.log(`Invoice saved as PDF at: ${filePath}`);
              } else {
                console.error('Error saving the invoice.');
              }
            })
            .catch((error) => {
              console.error('Error:', error);
            });
          console.log(`Folder created at: ${directoryPath}`);
        })
        .catch((error) => {
          console.error('Error creating folder:', error);
        });
    } else {
      try {
        const albumPath = `${RNFS.DownloadDirectoryPath}/${'Skully'}`;
        const fileName = `${randomFourDigitNumber}.pdf`;
        const filePathInCache = `${RNFS.CachesDirectoryPath}/${fileName}`;
        const filePathInAlbum = `${albumPath}/${fileName}`;
        RNFS.mkdir(albumPath)
          .then(() => {
            RNFS.writeFile(filePathInCache, 'base64').then(() => RNFS.copyFile(filePathInCache, filePathInAlbum)
              // Next step to show album without the need to re-boot your device:
              .then(() => RNFS.scanFile(filePathInAlbum))
              .then(() => {
                console.log('File Saved Successfully!');
              }));
          })
          .catch((error: any) => {
            console.log('Could not create dir', error);
          });
      } catch (error) {
        console.log(" error:", error)
      }
    
    }



  };

  return (
    <View style={{ flex: 1 }}>
      <PurchaseOrderDetails
        flatListRef={flatListRef}
        onViewRef={onViewRef}
        handleBankDetails={handleBankDetails}
        handleDefaultCard={handleDefaultCard}
        viewConfigRef={viewConfigRef}
        handleCheckoutEdit={handleCheckoutEdit}
        handleDownloadInvoice={handleDownloadInvoice}
        hatArray={hatArray}
        renderItem={handleHatListRenderItem}
        scrollX={scrollX}
        currentIndex={currentIndex}
        handleChangeAddress={handleChangeAddress}
      />
    </View>
  );
};
export default PurchaseOrderDetailsView;
