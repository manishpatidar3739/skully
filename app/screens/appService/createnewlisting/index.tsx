import React, { useContext, useEffect, useState } from "react";
import { ActivityIndicator, Alert, Dimensions, Image, Linking, PermissionsAndroid, Platform, ScrollView, Text, TouchableOpacity, View } from "react-native";
import CreateNewListingScreenView from "./components/createnewlisting";
import * as yup from 'yup';
import strings from "../../../components/locales";
import { StackActions, useNavigation } from "@react-navigation/native";
import ImageGridView from "./components/imagegrid";
import { HAT2_IMAGE, HAT3_IMAGE, HAT6_IMAGE, IMAGE_BG_BLACK, HAT1_IMAGE, HAT5_IMAGE, HAT4_IMAGE, CLOSE_ICON, LINE_IMAGE, CHECKED_TERMS_ICON, UN_CHECKED_TERMS_ICON, CROP_IMAGE } from "../../../theme/constantImages";
import styles from "./components/styles";
import { CameraRoll } from "@react-native-camera-roll/camera-roll";
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { colors } from "../../../theme/colors";
import { fonts } from "../../../theme/Fonts";
import { verticalScale } from "../../../utils/scale";
import { ImageSourcePropType } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { ImageBackground } from "react-native";
import DeviceInfo from "react-native-device-info";
import { UserContext } from "../../../utils/UserContext";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import ImageLoader from "../../../components/ImageLoader/imageloader";
import AnimatedLottieView from "lottie-react-native";
import { BUTTON_LOADER, IMAGE_GRID_LOADER, DRAG_AND_DROP } from "../../../theme/lottiejson";
import Modal from "react-native-modal";
import Button from "../../../components/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { PRIVACY_POLICY, TERMS_OF_SERVICES } from "../../../services/config";
import moment from 'moment';
import CropSlider from "../../../components/CropSlider/CropSlider";
import ImageCropPicker from "react-native-image-crop-picker";
import DraggableGrid from "../../../components/DragComponent/src";
import { DimensionsScale } from "../../../theme/Dimensions";
// import { CropView } from 'react-native-image-crop-tools';
import RNFS from 'react-native-fs';
import ImageResizer from '@bam.tech/react-native-image-resizer';

const CreateNewListingScreen = (props: any) => {
  const params = props?.route?.params
  const { userData, setUserData }: any = useContext(UserContext);
  const navigation: any = useNavigation();
  const [photosList, setPhotosList] = useState<any>([]);
  const [isSellerPolicy, setIsSellerPolicy] = useState(false);
  const [isImageGrid, setIsImageGrid] = useState(false);
  const [isLoadingPublish, setIsLoadingPublish] = useState(false);
  const [gridEditor, setGridEditor] = useState(false);
  const [selectedImages, setSelectedImages] = useState<any>([]);
  const [termsAndConfitionModal, setTermsAndConfitionModal] = useState(false);
  const [isSelectedImages, setIsSelectedImages] = useState<any>([]);
  const [uploadImageList, setUploadImageList] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [otherOptionValue, setOtherOptionValue] = useState(params?.data?.attributes?.other ? params?.data?.attributes?.other : "");
  const [isTermsAndCondition, setIsTermsAndCondition] = useState(false);
  const [showAttention, setShowAttention] = useState(false);
  const [cropModal, setCropModal] = useState(false);

  const [colorsData, setColorsData] = useState([]);
  const [sizeData, setSizeData] = useState([]);
  const [conditionData, setConditionData] = useState([]);
  const [styleData, setStyle] = useState([]);
  const [brand, setBrand] = useState([]);
  const [quantity, setQuantity] = useState([]);

  const [selectedPlaceholder, setSelectedPlaceholder] = useState({
    color: params?.data?.attributes?.hat_color_name ? params?.data?.attributes?.hat_color_name.charAt(0).toUpperCase() + params?.data?.attributes?.hat_color_name.slice(1) : "Color",
    size: params?.data?.attributes?.hat_size_name ? params?.data?.attributes?.hat_size_name.charAt(0).toUpperCase() + params?.data?.attributes?.hat_size_name.slice(1) : "Size",
    condition: params?.data?.attributes?.hat_condition_name ? params?.data?.attributes?.hat_condition_name.charAt(0).toUpperCase() + params?.data?.attributes?.hat_condition_name.slice(1) : "Condition",
    style: params?.data?.attributes?.hat_type_name ? params?.data?.attributes?.hat_type_name.charAt(0).toUpperCase() + params?.data?.attributes?.hat_type_name.slice(1) : "Style",
    brand: params?.data?.attributes?.hat_brand_name ? params?.data?.attributes?.hat_brand_name.charAt(0).toUpperCase() + params?.data?.attributes?.hat_brand_name.slice(1) : "Brand",
    quantity: params?.data?.attributes?.available_quantity ? params?.data?.attributes?.available_quantity : 1,
  });

  const [hatDetail, setHatDetail] = useState({
    hat_brand_id: "",
    hat_type_id: "",
    hat_color_id: "",
    hat_size_id: "",
    hat_condition_id: "",
    quantity: 1,
  });
  const stringWithoutDollar = params?.data?.attributes?.price.replace(/\$/g, '');

  const [listingData, setListingData] = useState({
    titleName: params?.data?.attributes?.title ? params?.data?.attributes?.title : "",
    productDescription: params?.data?.attributes?.description ? params?.data?.attributes?.description : "",
    buyPrice: stringWithoutDollar ? stringWithoutDollar : "",
    // shippingPrice: "",
  });

  const newListingSchema = yup.object().shape({
    titleName: yup.string()
      .required(strings.titleNameRequired)
      .min(2, strings.titleNameLimit),
    // productDescription: yup.string()
    //   .required(strings.productDescriptionRequired)
    //   .min(2, strings.productDescriptionLimit),
    buyPrice: yup.string()
      .required(strings.buyNowPriceRequired),
    // shippingPrice: yup.string()
    // .required("Shipping price required"),
  });

  function handlePublish(item: any, formdata: any) {
    navigation.navigate("ListingPreview", { data: item, navType: 'NewListings', formdata: formdata })
  };

  function handleUpload() {
    fetchPhotos();

    setFetchLoader(true);
    setIsImageGrid(true);
  };

  useEffect(() => {
    handleFetchFilterList();
  }, [])

  async function handleCreateNewListing(title: any, description: any, price: any, value: any) {
    try {
      const header = {
        accept: 'application/json',
        "Content-Type": "multipart/form-data",
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      setIsLoading(true);
      // value === 'publish' && setIsLoadingPublish(true);
      let formdata = new FormData();
      hatDetail.hat_type_id && formdata.append("hat[hat_type_id]", hatDetail.hat_type_id)
      hatDetail.hat_color_id && formdata.append("hat[hat_color_id]", hatDetail.hat_color_id)
      hatDetail.hat_size_id && formdata.append("hat[hat_size_id]", hatDetail.hat_size_id)
      hatDetail.hat_brand_id && formdata.append("hat[hat_brand_id]", hatDetail.hat_brand_id)
      hatDetail.hat_condition_id && formdata.append("hat[hat_condition_id]", hatDetail.hat_condition_id)
      formdata.append("hat[price]", price)
      formdata.append("hat[buy_now_price]", price)
      formdata.append("hat[description]", description)
      formdata.append("hat[title]", title)
      formdata.append("hat[available_quantity]", hatDetail?.quantity)
      otherOptionValue && formdata.append("hat[other]", otherOptionValue)
      //@ts-ignore
      const sortedList: any = uploadImageList.slice().sort((a: any, b: any) => new Date(b.date) - new Date(a.date));
      const compareDates = (obj1: any, obj2: any) => {
        const moment1 = moment(obj1.date, 'HH:mm:ss.SSS');
        const moment2 = moment(obj2.date, 'HH:mm:ss.SSS');

        if (moment1.isAfter(moment2)) {
          return -1;
        } else if (moment1.isBefore(moment2)) {
          return 1;
        } else {
          return 0;
        }
      };
      //@ts-ignore
      const sortedTimeArray = sortedList.sort((a, b) => compareDates(b, a));
      params?.navType == 'UpdateList' ?
        value == 'update' ? '' : formdata.append("hat[publish_status]", value == 'save' ? 'drafted' : 'published')
        :
        formdata.append("hat[publish_status]", 'drafted')
      for (let i = 0; i < sortedTimeArray.length; i++) {
        formdata.append("hat[pictures][]", {
          uri: sortedTimeArray[i].node?.image?.uri,
          name: 'profile_image.jpg',
          type: Platform.OS == 'android' ? 'image/jpeg' : sortedTimeArray[i].node?.image?.type,
        })
      }
      try {
        if (params?.navType == 'UpdateList') {

          if (value === 'save') {
            const ressave = await apiCall('PUT', apiEndPoints.UPDATE_HAT + params?.data?.id, formdata, header);
            if (ressave.status == 200) {
              showCustomAlertMessage('Success', 'Listing Updated Successfully', 'success')
              navigation.navigate("ListPreviewUpdate", { data: ressave?.data?.data })
              setIsLoading(false);
              setIsLoadingPublish(false);
            } else {
              showCustomAlertMessage('Error', ressave?.data.errors[0], 'danger');
              setIsLoading(false)
              setIsLoadingPublish(false);
            }
          }

          if (value === 'publish') {
            const res = await apiCall('GET', apiEndPoints.CHECK_USER_AGREEMENT, null, header);
            if (res.data.success === true) {

              const respublish = await apiCall('PUT', apiEndPoints.UPDATE_HAT + params?.data?.id, formdata, header);
              if (respublish.status == 200) {
                showCustomAlertMessage('Success', 'Listing Updated Successfully', 'success')
                navigation.goBack(null);
              } else {
                showCustomAlertMessage('Error', respublish?.data.errors[0], 'danger');
                setIsLoading(false)
                setIsLoadingPublish(false);
              }
            } else {
              setIsLoading(false)
              setTermsAndConfitionModal(true);
            }
          }

          if (value === 'update') {
            const resupdate = await apiCall('PUT', apiEndPoints.UPDATE_HAT + params?.data?.id, formdata, header);
            if (resupdate.status == 200) {
              showCustomAlertMessage('Success', 'Listing Updated Successfully', 'success')
              navigation.goBack(null);
            } else {
              showCustomAlertMessage('Error', resupdate?.data.errors[0], 'danger');
              setIsLoading(false)
              setIsLoadingPublish(false);
            }
          }
        } else {
          if (value === 'save') {
            const saveres = await apiCall('POST', apiEndPoints.GET_CREATE_SELLER_HATS, formdata, header);
            if (saveres.data.success === true) {
              setIsLoading(false);
              setIsLoadingPublish(false);
              showCustomAlertMessage('Success', 'Saved to your draft', 'success')
              navigation.goBack(null);
            } else {
              showCustomAlertMessage('Error', saveres?.data.errors[0], 'danger');
              setIsLoading(false)
              setIsLoadingPublish(false);
            }
          } else {
            const res = await apiCall('GET', apiEndPoints.CHECK_USER_AGREEMENT, null, header);
            if (res.data.success === true) {
              const publishres = await apiCall('POST', apiEndPoints.GET_CREATE_SELLER_HATS, formdata, header);
              if (publishres.data.success === true) {
                setIsLoading(false);
                setIsLoadingPublish(false);
                handlePublish(publishres?.data?.data, formdata)
              } else {
                showCustomAlertMessage('Error', publishres?.data.errors[0], 'danger');
                setIsLoading(false)
                setIsLoadingPublish(false);
              }
            } else {
              setIsLoading(false)
              setTermsAndConfitionModal(true);
            }
          }
        }
      } catch (error: any) {
        setIsLoading(false);
        setIsLoadingPublish(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };
  function generateArray(num: any) {
    const result = [];
    for (let i = 1; i <= num; i++) {
      result.push({ name: i });
    }
    return result;
  }

  // Example usage:


  async function handleFetchFilterList() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.CREATE_HAT_DATASOURCE, null, header);
        if (res.status == 200) {
          const Colors = res?.data?.filter((val: any) => val.title == 'colors')
          const Sizes = res?.data?.filter((val: any) => val.title == 'sizes')
          const Conditions = res?.data?.filter((val: any) => val.title == 'conditions')
          const Styles = res?.data?.filter((val: any) => val.title == 'types')
          const Brands = res?.data?.filter((val: any) => val.title == 'brands')
          const generatedArray = generateArray(100);
          const QuantityDummyData = generatedArray;
          const modifiedColorArray = Colors[0].data.map(({ id, name }: any) => ({ value: id, name: name.charAt(0).toUpperCase() + name.slice(1) }));
          const modifiedSizesArray = Sizes[0].data.map(({ id, name }: any) => ({ value: id, name: name.charAt(0).toUpperCase() + name.slice(1) }));
          const modifiedConditionArray = Conditions[0].data.map(({ id, name }: any) => ({ value: id, name: name.charAt(0).toUpperCase() + name.slice(1) }));
          const modifiedStyleArray = Styles[0].data.map(({ id, name }: any) => ({ value: id, name: name.charAt(0).toUpperCase() + name.slice(1) }));
          const modifiedBrandArray = Brands[0].data.map(({ id, name }: any) => ({ value: id, name: name.charAt(0).toUpperCase() + name.slice(1) }));
          const modifiedQuantityArray: any = QuantityDummyData.map(({ id, name }: any) => ({ value: name, name: name.toString() }));
          setQuantity(modifiedQuantityArray);
          const matchedQuantityItem = modifiedQuantityArray.find((item: any) =>
            item?.value === params?.data?.attributes?.available_quantity
          );
          setColorsData(modifiedColorArray);
          const matchedColorItem = modifiedColorArray.find((item: any) => item?.name.toLowerCase() === params?.data?.attributes?.hat_color_name?.toLowerCase());
          setSizeData(modifiedSizesArray)
          const matchedSizeItem = modifiedSizesArray.find((item: any) => item?.name.toLowerCase() === params?.data?.attributes?.hat_size_name?.toLowerCase());
          setConditionData(modifiedConditionArray)
          const matchedConditionItem = modifiedConditionArray.find((item: any) => item?.name.toLowerCase() === params?.data?.attributes?.hat_condition_name?.toLowerCase());
          setStyle(modifiedStyleArray)
          const matchedStyleItem = modifiedStyleArray.find((item: any) => item?.name.toLowerCase() === params?.data?.attributes?.hat_type_name?.toLowerCase());
          setBrand(modifiedBrandArray)
          const matchedBrandItem = modifiedBrandArray.find((item: any) => item?.name.toLowerCase() === params?.data?.attributes?.hat_brand_name?.toLowerCase());
          setHatDetail({
            hat_brand_id: matchedBrandItem?.value,
            hat_type_id: matchedStyleItem?.value,
            hat_color_id: matchedColorItem?.value,
            hat_size_id: matchedSizeItem?.value,
            hat_condition_id: matchedConditionItem?.value,
            quantity: matchedQuantityItem ? matchedQuantityItem?.value : 1,
          });
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

  async function fetchPhotos() {
    if (Platform.OS === 'android') {
      request(version > 12 ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE).then((result) => {
        check(version > 12 ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE)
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
                handleFetchPhotos();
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
                    handleFetchPhotos();
                  }
                });
                break;
              case RESULTS.GRANTED:
                handleFetchPhotos();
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
  function handleBack() {
    setIsImageGrid(false);
  }

  const formatData = (data: { key: string; empty: boolean; }[], numColumns: number) => {
    const numberOfFullRows = Math.floor(data.length / numColumns);
    let numberOfElementsLastRow = data.length - (numberOfFullRows * numColumns);
    while (numberOfElementsLastRow !== numColumns && numberOfElementsLastRow !== 0) {
      data.push({ key: `blank-${numberOfElementsLastRow}`, empty: true });
      numberOfElementsLastRow++;
    }
    return data;
  };

  const selectedCount = photosList?.filter((item: any) => item.isSelected).length;

  function handleImageSelector(item: any, index: number) {
    const itemsArray: any = [...photosList];
    itemsArray[index].isSelected = !itemsArray[index].isSelected;
    itemsArray[index].date = moment().format('HH:mm:ss.SSS');
    setPhotosList(itemsArray);
    const data = itemsArray?.filter((val: any) => val.isSelected == true)
    setIsSelectedImages(data);
    if (selectedImages.includes(index)) {
      setSelectedImages(selectedImages.filter((item: any) => item !== index));
    } else {
      setSelectedImages([...selectedImages, index]);
    }
  };

  const renderImageGridItem = ({ item, index }: any) => {
    return (
      <TouchableOpacity onPress={() => handleImageSelector(item, index)} style={[styles.itemGrid]} >
        {/* <ImageLoader mainImageStyle={{height: Dimensions.get('window').width / 3 * 0.9, width: Dimensions.get('window').width / 3 * 0.9}} source={{ uri: item?.node?.image?.uri }} /> */}
        <Image source={{ uri: item?.node?.image?.uri }} style={{ height: Dimensions.get('window').width / 3 * 0.9, width: Dimensions.get('window').width / 3 * 0.9 }} />
        {item.isSelected && (
          <View style={[styles.innerItem, { height: Dimensions.get('window').width / 3 * 0.9, width: Dimensions.get('window').width / 3 * 0.9, left: verticalScale(2) }]} />
        )}
        {item.isSelected && <View style={{ position: 'absolute', zIndex: 9999999, backgroundColor: colors.commonWhiteColor, alignItems: 'center', justifyContent: 'center', height: verticalScale(22), width: verticalScale(22), borderRadius: verticalScale(19) }}>
          <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(14), color: colors.blackCommonColor }}>{selectedImages.includes(index) ? selectedImages.indexOf(index) + 1 : 0}</Text>
        </View>}
      </TouchableOpacity>
    );
  };
  const version: any = DeviceInfo.getSystemVersion();
  const [isFetchingPhotos, setIsFetchingPhotos] = useState(false);
  const [fetchLoader, setFetchLoader] = useState(false);
  const [pagesFetched, setPagesFetched] = useState(0);
  const [currentPageInfo, setCurrentPageInfo] = useState<any>({ has_next_page: true });

  const IMAGES_PER_PAGE = 15;

  async function handleFetchPhotos() {
    setTimeout(() => {
      setFetchLoader(false)
    }, 4000);
    // const response = await CameraRoll.getPhotos({
    //   first: 100000, // Change this to the number of photos you want to fetch
    //   assetType: 'Photos',
    // });
    // setPhotosList(response.edges);
    if (isFetchingPhotos || !currentPageInfo.has_next_page) {
      return;
    }
    setIsFetchingPhotos(true);
    try {
      const cameraRollParams: any = {
        first: IMAGES_PER_PAGE,
        after: currentPageInfo.end_cursor,
        assetType: 'Photos',
      };
      const data = await CameraRoll.getPhotos(cameraRollParams);
      setPhotosList([...photosList, ...data.edges.map((edge) => edge)])
      setPagesFetched(pagesFetched + 1);
      setCurrentPageInfo(data.page_info);
    } catch (e) {
      console.log("error:", e)
    } finally {
      setIsFetchingPhotos(false);
    }
  };

  const renderFooter = () => {
    return isFetchingPhotos ? (
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
        <AnimatedLottieView
          style={{ width: 120, height: 120 }}
          source={IMAGE_GRID_LOADER} autoPlay loop />
      </View>
    ) : null;
  };


  const openSettings = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:');
    } else {
      Linking.openSettings();
    }
  };


  const cropImagesSequentially = async (selectedImg:any) => {
      //@ts-ignore
      const sortedList: any = selectedImg.slice().sort((a: any, b: any) => new Date(b.date) - new Date(a.date));
      const compareDates = (obj1: any, obj2: any) => {
        const moment1 = moment(obj1.date, 'HH:mm:ss.SSS');
        const moment2 = moment(obj2.date, 'HH:mm:ss.SSS');

        if (moment1.isAfter(moment2)) {
          return -1;
        } else if (moment1.isBefore(moment2)) {
          return 1;
        } else {
          return 0;
        }
      };
      //@ts-ignore
      const sortedTimeArray = sortedList.sort((a, b) => compareDates(b, a));


    const croppedImages = [];
    for (let index = 0; index < sortedTimeArray.length; index++) {
      try {
        const image:any = await ImageCropPicker.openCropper({
          path: sortedTimeArray[index].node.image.uri,
          width: 800,
          height: 800,
          mediaType: 'photo'
        });
        image.sequenceNumber = index; // Assign sequence number to the image

        croppedImages.push(image); // Collect the cropped image in the array

        // Process the cropped image here
        
      } catch (error) {
        console.error('Error cropping image:', error);
      }
    }
    return croppedImages; // Return the array of cropped images
  };


  const compressImage = async (image:any) => {
    try {
      const compressedImg = [];
      for (let index = 0; index < isSelectedImages.length; index++) {
        try {
          const image = await ImageResizer.createResizedImage(
            isSelectedImages[index].node.image.uri,
            2000, // Width
            2000, // Height
            'JPEG', // Format
            100, // Quality (0-100)
            0, // Rotation (0 = no rotation)
          );
          
          compressedImg.push(image); // Collect the cropped image in the array
          
        } catch (error) {
          console.error('Error cropping image:', error);
        }
      }
      return compressedImg; // Return the array of cropped images 
    } catch (error) {
      console.log('Error compressing image:', error);
    }
  }
  
  function handleImageData() {
    if (isSelectedImages?.length > 4) {
      showCustomAlertMessage('Warning', 'Please select up to 4 images ', 'warning', '', 'top', '', 2500, { height: 110 });
    } else {
            // Usage
        cropImagesSequentially(isSelectedImages)
        .then(async(croppedImages) => {
          croppedImages.forEach((image, index) => {
            image.sequenceNumber = index;
        });
          // const compressedImage = await compressImage(croppedImages);

          // handleSelectImage(compressedImage);
          handleSelectImage(croppedImages);

          // Further processing of the array of cropped images
        })
        .catch(error => {
          console.error('Error cropping images:', error);
        });
        // setCropModal(true)

    }
  };

  function handleChangeImage() {
    fetchPhotos()
    setFetchLoader(true);
    setIsImageGrid(true);
  }

  useEffect(() => {
    if (params?.data?.attributes?.pictures) {
      const transformedArray = params?.data?.attributes?.pictures.map((item: any) => ({
        isSelected: true,
        node: {
          image: {
            uri: item?.url,
            type: item?.type,
          },
        },
      }));
      const combinedArray = uploadImageList.concat(transformedArray);
      setUploadImageList(combinedArray);
    }
  }, [])

  function handleSelectedImages({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleChangeImage()} style={styles.listContain}>
        <Image style={styles.mainHatImageStyle} source={{ uri: item?.node?.image?.uri }} />
        <ImageBackground imageStyle={{ borderRadius: verticalScale(6), borderTopLeftRadius: 0, borderTopRightRadius: 0 }} style={[styles.mainHatImageStyle, { position: 'absolute', height: verticalScale(30), justifyContent: 'center', alignItems: 'center', bottom: 0, borderRadius: 0 }]} source={IMAGE_BG_BLACK} >
          <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(13), color: colors.commonWhiteColor }}>Change image</Text>
        </ImageBackground>
      </TouchableOpacity>
    )

  }

  function handleOtherFeild(value: any) {
    setOtherOptionValue(value)
  };

  function handleChecked(params: any) {
    if (params == 1) {
      setIsTermsAndCondition(!isTermsAndCondition)
    } else {
      setIsSellerPolicy(!isSellerPolicy)
    }
  };

  async function handleUpdateTermsAndCondition() {
    try {
      let formdata = new FormData();
      formdata.append("read_terms_of_services", true)
      formdata.append("read_privacy_policy", true)
      const header = {
        "Content-Type": "multipart/form-data",
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('PUT', apiEndPoints.USER_SIGNUP, formdata, header);
        if (res.status == 200) {
          await AsyncStorage.setItem('userData', JSON.stringify(res));
          await setUserData(res);
          setShowAttention(true);
          setIsTermsAndCondition(false);
          setIsSellerPolicy(false);
        }
      } catch (error: any) {
        setShowAttention(true);
        setIsTermsAndCondition(false);
        setIsSellerPolicy(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      setShowAttention(true);
      setIsTermsAndCondition(false);
      console.log("error:", error)
      setIsSellerPolicy(false);
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  async function handleConfirmationModalAgree() {
    handleUpdateTermsAndCondition()
  };

  const handleTermsOfServices = (params: any) => {
    if (params == 1) {
      const url = TERMS_OF_SERVICES; // Replace with your desired URL
      Linking.openURL(url)
        .then(() => {
          // Link opened successfully
        })
        .catch((error) => {
          console.error('Failed to open link: ', error);
        });
    } else {
      const url = PRIVACY_POLICY; // Replace with your desired URL
      Linking.openURL(url)
        .then(() => {
          // Link opened successfully
        })
        .catch((error) => {
          console.error('Failed to open link: ', error);
        });
    }
  };


  function handleSelectImage(imageArr: any) {

    if (params?.data?.attributes?.pictures) {
      const transformedArray = params?.data?.attributes?.pictures.map((item: any) => ({
        isSelected: true,
        node: {
          image: {
            uri: item.url,
            type: item?.type,
          },
        },
      }));

      const transformedArrayImageArr = imageArr.map((item: any) => ({
        isSelected: true,
        node: {
          image: {
            uri: item?.image ? item?.image : item?.path,
            type: item?.type ? item?.type : item?.mime,
          },
        },
      }));

      const combinedArray = transformedArrayImageArr.concat(transformedArray);
      setUploadImageList(combinedArray);
      setIsImageGrid(false);
      setCropModal(false);
    } else {
      const transformedArray = imageArr.map((item: any) => ({
        isSelected: true,
        node: {
          image: {
            uri: item.path,
            type: item?.type,
          },
        },
      }));
      setUploadImageList(transformedArray);
      setIsImageGrid(false);
      setCropModal(false);
    }
  }

  function handleCloseCropModal() {
    setCropModal(false);
  }


  //@ts-ignore
  const sortedList: any = uploadImageList.slice().sort((a: any, b: any) => new Date(b.date) - new Date(a.date));

  const compareDates = (obj1: any, obj2: any) => {
    const moment1 = moment(obj1.date, 'HH:mm:ss.SSS');
    const moment2 = moment(obj2.date, 'HH:mm:ss.SSS');

    if (moment1.isAfter(moment2)) {
      return -1;
    } else if (moment1.isBefore(moment2)) {
      return 1;
    } else {
      return 0;
    }
  };
  const sortedTimeArray = sortedList.sort((a: any, b: any) => compareDates(b, a));

  const [boxes, setBoxes] = useState([]);

  function handleOpenEditorGrid() {
    const dataArr: any = generateEditorArray(sortedTimeArray);
    setBoxes(dataArr);
    setGridEditor(true)
  };

  const generateEditorArray = (inputArray: any) => {
    // Function to convert number to word
    const numberToWord: any = (num: any) => {
      const ones = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
      const tens = ['eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
      const twenties = ['twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

      if (num === 0) return 'zero';
      if (num <= 10) return ones[num - 1];
      if (num < 20) return tens[num - 11];
      if (num < 100) return twenties[Math.floor(num / 10) - 2] + (num % 10 !== 0 ? '-' + ones[num % 10 - 1] : '');
      if (num < 1000) return numberToWord(Math.floor(num / 100)) + ' hundred' + (num % 100 !== 0 ? ' ' + numberToWord(num % 100) : '');
      if (num < 1000000) return numberToWord(Math.floor(num / 1000)) + ' thousand' + (num % 1000 !== 0 ? ' ' + numberToWord(num % 1000) : '');
      // Add more conditions as needed for larger numbers
      return 'unknown';
    };

    // Generate words dynamically based on array length
    const generateWords = (length: any) => {
      const units = [];
      for (let i = 0; i < length; i++) {
        units.push(numberToWord(i + 1));
      }
      return units;
    };

    const length = inputArray.length;
    const words = generateWords(length);

    // Modify the input array with objects having name and key properties
    const modifiedArray = inputArray.map((item: any, index: any) => {
      return {
        ...item,
        name: (index + 1).toString(),
        key: words[index] || ''
      };
    });

    return modifiedArray;
  };

  const onDragRelease = (data: any) => {
    setBoxes(data);
    setUploadImageList(data)
  };




  return (
    <View style={{ flex: 1 }}>
      {isImageGrid ?
        <ImageGridView
          handleFetchPhotos={handleFetchPhotos}
          handleImageData={handleImageData}
          renderFooter={renderFooter}
          handleBack={handleBack}
          photosList={photosList}
          selectedCount={selectedCount}
          fetchLoader={fetchLoader}
          renderImageGridItem={renderImageGridItem}
          formatData={formatData}

        /> :
        <CreateNewListingScreenView
          newListingSchema={newListingSchema}
          handleOpenEditorGrid={handleOpenEditorGrid}
          listingData={listingData}
          uploadImageList={uploadImageList}
          handleSelectedImages={handleSelectedImages}
          setListingData={setListingData}
          colorsData={colorsData}
          conditionData={conditionData}
          isLoadingPublish={isLoadingPublish}
          isLoading={isLoading}
          sizeData={sizeData}
          otherOptionValue={otherOptionValue}
          handleOtherFeild={handleOtherFeild}
          handleCreateNewListing={handleCreateNewListing}
          handleUpload={handleUpload}
          styleData={styleData}
          quantity={quantity}
          brand={brand}
          setHatDetail={setHatDetail}
          hatDetail={hatDetail}
          selectedPlaceholder={selectedPlaceholder}
          params={params}
        />
      }
      {isLoading && <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)', flex: 1, position: 'absolute', zIndex: 9999, bottom: 0, top: 0, left: 0, right: 0, alignItems: 'center', justifyContent: 'center' }}>
        <AnimatedLottieView
          style={{ width: 50, height: 50 }}
          source={BUTTON_LOADER} autoPlay loop />
      </View>}


      <Modal
        isVisible={termsAndConfitionModal}
        onBackdropPress={() => { setTermsAndConfitionModal(false), setShowAttention(false) }}

      >
        <View style={[styles.deletModalMainContainer, { height: showAttention ? Platform.OS == 'ios' ? '40%' : '45%' : Platform.OS == 'ios' ? '50%' : '60%'   }]}>
          <View style={styles.firstModalContainer}>
            <TouchableOpacity onPress={() => { setTermsAndConfitionModal(false), setShowAttention(false) }}>
              <Image style={styles.crossImageStyle} source={CLOSE_ICON} />
            </TouchableOpacity>
          </View>
          <View style={styles.modalSecondContainer}>
            {showAttention ?
             <>
             <Text style={[styles.termsandconditiontext, { fontSize: verticalScale(16) }]}><Text style={{ fontFamily: fonts.heavy }}>Attention Sellers! </Text>{`Please add your shipping cost in your Seller Policy, which can be accessed through your Profile in Settings. Your shipping rate will automatically be applied to all of your listings and can be adjusted or removed at any time.`}</Text>
             <Text style={[styles.termsandconditiontext, { fontSize: verticalScale(16),paddingVertical: verticalScale(0) }]}>{`Funds will not be available for withdrawal until orders are fulfilled & confirmed.`}</Text>
           </>
              :
              <>
                <Text style={styles.welcomeTextStyle}>{strings.welcomeLabel}</Text>
                <Text style={styles.termsandconditiontext}>{strings.termsAndConditions}</Text>
                <TouchableOpacity onPress={() => handleTermsOfServices(1)}>
                  <Text style={[styles.termsOfServiceStyle]}>{strings.termsofserviceslabel}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleTermsOfServices(2)}>
                  <Text style={[styles.termsOfServiceStyle]}>{strings.privacyPolicyLabel}</Text>
                </TouchableOpacity>

                <Image style={styles.borderStyles} source={LINE_IMAGE} />
                <View style={{ width: '100%', alignItems: 'center', marginVertical: verticalScale(10) }}>
                  <Button
                    buttonText={strings.agreeLabel}
                    buttonType={'primary'}
                    isButtonDisabled={isSellerPolicy && isTermsAndCondition ? false : true}
                    loading={isSellerPolicy && isTermsAndCondition ? false : true}
                    style={{ width: '45%' }}
                    onPress={() => handleConfirmationModalAgree()}
                  />
                </View>
                <View style={{ flexDirection: 'row' }}>
                  <View style={{ flex: 1.2, alignItems: 'flex-end' }}>
                    <TouchableOpacity onPress={() => handleChecked(1)}>
                      <Image style={{ width: verticalScale(15), height: verticalScale(15), top: 2 }} source={isTermsAndCondition ? CHECKED_TERMS_ICON : UN_CHECKED_TERMS_ICON} />
                    </TouchableOpacity>
                  </View>
                  <View style={{ flex: 4.8, alignItems: 'flex-start' }}>
                    <Text style={styles.readTermsOfServicesStyle}>{strings.readTermsOfServicesLabel}</Text>
                  </View>
                </View>
                <View style={{ flexDirection: 'row', marginTop: verticalScale(5) }}>
                  <View style={{ flex: 1.2, alignItems: 'flex-end' }}>
                    <TouchableOpacity onPress={() => handleChecked(2)}>
                      <Image style={{ width: verticalScale(15), height: verticalScale(15), top: 2 }} source={isSellerPolicy ? CHECKED_TERMS_ICON : UN_CHECKED_TERMS_ICON} />
                    </TouchableOpacity>
                  </View>
                  <View style={{ flex: 4.8, alignItems: 'flex-start' }}>
                    <Text style={styles.readTermsOfServicesStyle}>{strings.readPrivacyPolicyLabel}</Text>
                  </View>
                </View>
              </>
            }
          </View>
        </View>
      </Modal>


      <Modal
        isVisible={cropModal}
        style={{ margin: 0 }}
        onBackdropPress={() => { setCropModal(false) }}
      >
        <View style={[styles.deletModalMainContainer, { height: '100%', backgroundColor: colors.blackCommonColor }]}>
          <View style={{
            top: verticalScale(30),
            flex: 0.5,
            padding: 20,
            alignItems: 'flex-end',
          }}>
          </View>
          <View style={{
            flex: 5.5,
            alignItems: 'center',
            paddingBottom: verticalScale(30),
          }}>
            <CropSlider
              imageArray={isSelectedImages}
              handleCloseCropModal={handleCloseCropModal}
              handleSelectImage={handleSelectImage}
            />
          </View>
        </View>
      </Modal>


      <Modal
        isVisible={gridEditor}
        style={{ margin: 0 }}
        onBackdropPress={() => { setGridEditor(false) }}
      >
        <View style={[styles.deletModalMainContainer, { height: '100%', backgroundColor: colors.commonWhiteColor }]}>
          <View style={{
            top: verticalScale(30),
            flex: 0.5,
            padding: 20,
            alignItems: 'flex-end',
          }}>
            <TouchableOpacity style={{ height: 60, width: 60, justifyContent: 'center', alignItems: 'center' }} onPress={() => { setGridEditor(false) }}>
              <Image style={styles.crossImageStyle} source={CLOSE_ICON} />
            </TouchableOpacity>
          </View>

          <AnimatedLottieView
            style={{ width: verticalScale(80), height: verticalScale(80) }}
            source={DRAG_AND_DROP}
            autoPlay
            loop={false}
          />

          <View style={{ paddingHorizontal: 20, paddingTop: verticalScale(30) }}>
            <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(14), color: colors.inputLabelColor }}>Note: Drag & drop the images to customize your listing display.</Text>
            <Image style={[styles.borderStyles, { width: '100%' }]} source={LINE_IMAGE} />
          </View>

          <ScrollView bounces={false} style={{ height: DimensionsScale.height / 1.5 }} contentContainerStyle={{ flexGrow: 1 }}>
            <DraggableGrid
              numColumns={3} // Set numColumns to the number of items
              data={boxes}
              style={{ flexDirection: 'row' }}
              renderItem={(item: any) => {
                return (
                  <View key={item.key} style={[styles.listContain, { marginHorizontal: 10 }]}>
                    <Image style={[styles.box]} source={{ uri: item?.node?.image?.uri }} />
                  </View>
                )
              }}
              onDragRelease={onDragRelease}
            />
          </ScrollView>

        </View>
      </Modal>

    </View>
  );
};
export default CreateNewListingScreen;
