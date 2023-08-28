import React, { useEffect, useState } from "react";
import { Alert, Dimensions, Image, Linking, PermissionsAndroid, Platform, Text, TouchableOpacity, View } from "react-native";
import CreateNewListingScreenView from "./components/createnewlisting";
import * as yup from 'yup';
import strings from "../../../components/locales";
import { useNavigation } from "@react-navigation/native";
import ImageGridView from "./components/imagegrid";
import { HAT2_IMAGE, HAT6_IMAGE } from "../../../theme/constantImages";
import styles from "./components/styles";
import { CameraRoll } from "@react-native-camera-roll/camera-roll";
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { colors } from "../../../theme/colors";
import { fonts } from "../../../theme/Fonts";
import { verticalScale } from "../../../utils/scale";

const CreateNewListingScreen = () => {
  const navigation: any = useNavigation();
  const [photosList, setPhotosList] = useState<any>([]);
  const [isImageGrid, setIsImageGrid] = useState(false);
  const [selectedImages, setSelectedImages] = useState<any>([]);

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


    if (selectedImages.includes(index)) {
      setSelectedImages(selectedImages.filter((item:any) => item !== index));
    } else {
      setSelectedImages([...selectedImages, index]);
    }

  };

  const selectedImageCount = selectedImages.length;

  const renderImageGridItem = ({ item, index }: any) => {
    return (
      <TouchableOpacity onPress={() => handleImageSelector(item, index)} style={[styles.itemGrid]} >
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
            console.log("🚀 ~ file: index.tsx:159 ~ .then ~ result:", result)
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
    setPhotosList(response.edges);
  };


  const openSettings = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:');
    } else {
      Linking.openSettings();
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {isImageGrid ?
        <ImageGridView
          handleBack={handleBack}
          photosList={photosList}
          selectedCount={selectedCount}
          renderImageGridItem={renderImageGridItem}
          formatData={formatData} /> :
        <CreateNewListingScreenView
          newListingSchema={newListingSchema}
          listingData={listingData}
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
