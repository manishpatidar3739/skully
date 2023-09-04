import React, { useState } from "react";
import PropTypes from 'prop-types';
import {
  Platform,
  Alert,
} from "react-native";
import ImageResizer from '@bam.tech/react-native-image-resizer';
import RNFS from "react-native-fs";
// import * as ImagePicker from "react-native-image-picker"
import strings from "../locales";
import { Linking } from "react-native";
import { check, PERMISSIONS, RESULTS, request, checkMultiple } from 'react-native-permissions';
import PickerModal from "../ImagePickerModal/PickerModal";
import ImageCropPicker from "react-native-image-crop-picker";
import { showCustomAlertMessage } from "../showAlertMessage";

const options: any = {
  title: "Select Avatar",
  storageOptions: {
    skipBackup: true,
    path: "images"
  },
  includeBase64: true,
  cropping: true
};


const FormImagePicker = ({
  value,
  touched,
  error,
  onImageChange,
  showPreview,
  renderTrigger,
  ...rest
}: any) => {
  const [isVisible, setVisible] = useState(false);
  const selectImage = () => {
    return (
      setVisible(true)
    )
  };

  const openSettings = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:');
    } else {
      Linking.openSettings();
    }
  };


  async function handleCamera() {
    try {
      setTimeout(() => {
        ImageCropPicker.openCamera({
          cropping: true,
          mediaType: "photo",
        }).then((image: any) => {
          onImageChange({
            uri: image.path,
            fileName: image.filename,
            type: image.mime
          });
        }).catch((error) => {
          console.log("error--", error)
        })
      }, 1000);
    } catch (error) {
      console.log("error open camera", error)
    }
  };

  function handleImageLibrary() {
    try {
      setTimeout(() => {
        ImageCropPicker.openPicker({
          cropping: true,
          mediaType: "photo",
        }).then((image: any) => {
          onImageChange({
            uri: image.path,
            fileName: image.filename,
            type: image.mime
          });
        }).catch((error) => {
          console.log("error--", error)
        })
      }, 1000);
    } catch (error) {
      console.log("error open album", error)
    }
  };
  // const errors = error && touched ? error : undefined;
  return (
    <>
      {renderTrigger(selectImage)}
      <PickerModal
        title="You can either take a picture or select one from your album."
        isVisible={isVisible}
        data={["Take a photo", "Select from album"]}
        onPress={(selectedItem: string, index: number) => {
          setVisible(false);
          if (selectedItem === 'Take a photo') {
            check(Platform.OS == 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA)
              .then((result) => {
                console.log("🚀 ~ file: ImagePicker.tsx:107 ~ .then ~ result:", result)
                switch (result) {
                  case RESULTS.UNAVAILABLE:
                    console.log('This feature is not available (on this device / in this context)');
                    break;
                  case RESULTS.DENIED:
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
                    console.log('The permission has not been requested / is denied but requestable');
                    break;
                  case RESULTS.LIMITED:
                    console.log('The permission is limited: some actions are possible');
                    break;
                  case RESULTS.GRANTED:
                    handleCamera();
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
          } else {
            if (Platform.OS == 'ios') {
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
                      handleImageLibrary();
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
            } else {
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
                      handleImageLibrary();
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
            }
          }
        }}
        onCancelPress={() => {
          setVisible(false);
        }}
        onBackdropPress={() => {
          setVisible(false);
        }}
      />
    </>
  );
};


FormImagePicker.propTypes = {
  renderTrigger: PropTypes.func.isRequired,
  onImageChange: PropTypes.func.isRequired,
  showPreview: PropTypes.bool
};

FormImagePicker.defaultProps = {
  showPreview: false
};

export default FormImagePicker;
