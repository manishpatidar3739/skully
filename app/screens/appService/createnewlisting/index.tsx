import React, { useEffect, useState } from "react";
import { Alert, Dimensions, Image, Linking, PermissionsAndroid, Platform, Text, TouchableOpacity, View } from "react-native";
import CreateNewListingScreenView from "./components/createnewlisting";
import * as yup from 'yup';
import strings from "../../../components/locales";
import { useNavigation } from "@react-navigation/native";
import ImageGridView from "./components/imagegrid";
import { HAT2_IMAGE, HAT3_IMAGE, HAT6_IMAGE, IMAGE_BG_BLACK, HAT1_IMAGE, HAT5_IMAGE, HAT4_IMAGE } from "../../../theme/constantImages";
import styles from "./components/styles";
import { CameraRoll } from "@react-native-camera-roll/camera-roll";
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { colors } from "../../../theme/colors";
import { fonts } from "../../../theme/Fonts";
import { verticalScale } from "../../../utils/scale";
import { ImageSourcePropType } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { ImageBackground } from "react-native";

const CreateNewListingScreen = () => {
  const navigation: any = useNavigation();
  const [photosList, setPhotosList] = useState<any>([
    {
      id: 0,
      image: HAT6_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 240',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 3,
      image: HAT1_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 4,
      image: HAT5_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
  ]);
  const [isImageGrid, setIsImageGrid] = useState(false);
  const [selectedImages, setSelectedImages] = useState<any>([]);
  const [isSelectedImages, setIsSelectedImages] = useState<any>([]);

  const [colorsData, setColorsData] = useState([
    { value: 1, name: 'Red' },
    { value: 2, name: 'Yellow' },
    { value: 3, name: 'Green' },
    { value: 4, name: 'Blue' },
    { value: 5, name: 'Black' },
    { value: 6, name: 'White' },
  ]);
  const [sizeData, setSizeData] = useState([
    { value: 1, name: 'Small' },
    { value: 2, name: 'Medium' },
    { value: 3, name: 'Large' },
    { value: 4, name: 'X-Large' },
    { value: 5, name: 'XX-Large' },
    { value: 6, name: 'XXX-Large' },
  ]);
  const [conditionData, setConditionData] = useState([
    { value: 1, name: 'Option 1' },
    { value: 2, name: 'Option 2' },
    { value: 3, name: 'Option 3' },
    { value: 4, name: 'Option 4' },
    { value: 5, name: 'Option 5' },
  ]);
  const [listingData, setListingData] = useState({
    titleName: "",
    productDescription: "",
    buyPrice: "",
  });

  const newListingSchema = yup.object().shape({
    titleName: yup.string()
      .required(strings.titleNameRequired)
      .min(2, strings.titleNameLimit),
    productDescription: yup.string()
      .required(strings.productDescriptionRequired)
      .min(2, strings.productDescriptionLimit),
    buyPrice: yup.string()
      .required(strings.buyNowPriceRequired),
  });

  function handleCreateNewListing() {

  };
  function handlePublish() {
    navigation.navigate("ListingPreview")
  };
  function handleUpload() {
    setIsImageGrid(true);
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
        <Image source={item.image} style={{ height: Dimensions.get('window').width / 3 * 0.9, width: Dimensions.get('window').width / 3 * 0.9 }} />
        {/* <Image source={{ uri: item?.node?.image?.uri }} style={{ height: Dimensions.get('window').width / 3 * 0.9, width: Dimensions.get('window').width / 3 * 0.9 }} /> */}
        {item.isSelected && (
          <View style={[styles.innerItem, { height: Dimensions.get('window').width / 3 * 0.9, width: Dimensions.get('window').width / 3 * 0.9, left: verticalScale(2) }]} />
        )}
        {item.isSelected && <View style={{ position: 'absolute', zIndex: 9999999, backgroundColor: colors.commonWhiteColor, alignItems: 'center', justifyContent: 'center', height: verticalScale(22), width: verticalScale(22), borderRadius: verticalScale(19) }}>
          <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(14), color: colors.blackCommonColor }}>{selectedImages.includes(index) ? selectedImages.indexOf(index) + 1 : 0}</Text>
        </View>}
      </TouchableOpacity>
    );
  };

  useEffect(() => {
    async function fetchPhotos() {
      if (Platform.OS === 'android') {
        check(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE)
          .then((result) => {
            switch (result) {
              case RESULTS.UNAVAILABLE:
                console.log('This feature is not available (on this device / in this context)');
                break;
              case RESULTS.DENIED:
                request(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE).then((result) => {
                  if (result == 'blocked') {
                    Alert.alert(
                      strings.photoLibraryLabel || "",
                      strings.photoLibraryDescriptionLabel || "",
                      [
                        { text: strings.cancelLabel, style: 'cancel' },
                        { text: strings.openSettings, onPress: openSettings },
                      ]
                    );
                  }
                });
                break;
              case RESULTS.LIMITED:
                console.log('The permission is limited: some actions are possible');
                break;
              case RESULTS.GRANTED:
                handleFetchPhotos();
                break;
              case RESULTS.BLOCKED:
                request(Platform.OS == 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA).then((result) => {
                  if (result == 'blocked') {
                    Alert.alert(
                      strings.cameraLibraryLabel || "",
                      strings.cameraLibraryDescriptionLabel || "",
                      [
                        { text: strings.cancelLabel, style: 'cancel' },
                        { text: strings.openSettings, onPress: openSettings },
                      ]
                    );
                  }
                });
                break;
            }
          })
          .catch((error) => {
            console.log("error", error);
          });
      } else if (Platform.OS === 'ios') {
        check(PERMISSIONS.IOS.PHOTO_LIBRARY)
          .then((result) => {
            switch (result) {
              case RESULTS.UNAVAILABLE:
                if (result == 'unavailable') {
                  Alert.alert(
                    strings.photoLibraryLabel || "",
                    strings.photoLibraryDescriptionLabel || "",
                    [
                      { text: strings.cancelLabel, style: 'cancel' },
                      { text: strings.openSettings, onPress: openSettings },
                    ]
                  );
                }
                break;
              case RESULTS.DENIED:
                request(PERMISSIONS.IOS.PHOTO_LIBRARY).then((result) => {
                  if (result == 'blocked') {
                    Alert.alert(
                      strings.photoLibraryLabel || "",
                      strings.photoLibraryDescriptionLabel || "",
                      [
                        { text: strings.cancelLabel, style: 'cancel' },
                        { text: strings.openSettings, onPress: openSettings },
                      ]
                    );
                  }
                });
                break;
              case RESULTS.LIMITED:
                request(PERMISSIONS.IOS.PHOTO_LIBRARY).then((result) => {
                  if (result == 'limited') {
                    Alert.alert(
                      strings.photoLibraryLabel || "",
                      strings.photoLibraryDescriptionLabel || "",
                      [
                        { text: strings.cancelLabel, style: 'cancel' },
                        { text: strings.openSettings, onPress: openSettings },
                      ]
                    );
                  }
                });
                break;
              case RESULTS.GRANTED:
                handleFetchPhotos();
                console.log('The permission is granted');
                break;
              case RESULTS.BLOCKED:
                request(PERMISSIONS.IOS.PHOTO_LIBRARY).then((result) => {
                  if (result == 'blocked') {
                    Alert.alert(
                      strings.photoLibraryLabel || "",
                      strings.photoLibraryDescriptionLabel || "",
                      [
                        { text: strings.cancelLabel, style: 'cancel' },
                        { text: strings.openSettings, onPress: openSettings },
                      ]
                    );
                  }
                });
                break;
            }
          })
          .catch((error) => {
            console.log("error", error);
          });
      }
    }
    fetchPhotos();
  }, []);

  async function handleFetchPhotos() {
    const response = await CameraRoll.getPhotos({
      first: 20, // Change this to the number of photos you want to fetch
      assetType: 'Photos',
    });

    // setPhotosList(response.edges);
  };


  const openSettings = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:');
    } else {
      Linking.openSettings();
    }
  };

  function handleImageData() {
    setIsImageGrid(false);
  }

  function handleSelectedImages({ item, index }: any) {
    return (
      <TouchableOpacity style={styles.listContain}>
      
          <Image style={styles.mainHatImageStyle} source={item.image} />
          {/* <Image style={styles.mainHatImageStyle} source={{ uri: item?.node?.image?.uri }} /> */}
        <ImageBackground imageStyle={{borderRadius: verticalScale(6),borderTopLeftRadius:0,borderTopRightRadius:0}} style={[styles.mainHatImageStyle,{position:'absolute',height:verticalScale(30),justifyContent:'center',alignItems:'center',bottom:0,borderRadius:0}]}  source={IMAGE_BG_BLACK} >
          <Text style={{fontFamily:fonts.light,fontSize:verticalScale(13),color:colors.commonWhiteColor}}>Change image</Text>
          </ImageBackground> 
      </TouchableOpacity>
    )

  }

  return (
    <View style={{ flex: 1 }}>
      {isImageGrid ?
        <ImageGridView
          handleImageData={handleImageData}
          handleBack={handleBack}
          photosList={photosList}
          selectedCount={selectedCount}
          renderImageGridItem={renderImageGridItem}
          formatData={formatData} /> :
        <CreateNewListingScreenView
          newListingSchema={newListingSchema}
          listingData={listingData}
          isSelectedImages={isSelectedImages}
          handleSelectedImages={handleSelectedImages}
          setListingData={setListingData}
          colorsData={colorsData}
          conditionData={conditionData}
          sizeData={sizeData}
          handleCreateNewListing={handleCreateNewListing}
          handlePublish={handlePublish}
          handleUpload={handleUpload}
        />
      }
    </View>
  );
};
export default CreateNewListingScreen;
