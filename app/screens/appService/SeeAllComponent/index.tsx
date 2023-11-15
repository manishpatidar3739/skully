import React, { useContext, useEffect, useState } from "react";
import { FlatList, Image, ImageBackground, Text, TouchableOpacity, View } from "react-native";
import { BACK_ICON, CHECKED_BOX, LIKE_IMAGE, UN_CHECKED_BOX, UN_LIKE_IMAGE } from "../../../theme/constantImages";
import styles from "./component/styles";
import { colors } from "../../../theme/colors";
import { verticalScale } from "../../../utils/scale";
import Button from "../../../components/Button";
import strings from "../../../components/locales";
import { fonts } from "../../../theme/Fonts";
import Modal from "react-native-modal";
import { BASEURL } from "../../../services/config";
import { UserContext } from "../../../utils/UserContext";
import { apiCall, isUploadedByCurrentUser } from "../../../utils/httpClient";
import apiEndPoints from "../../../utils/apiEndPoints";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { DimensionsScale } from "../../../theme/Dimensions";
import SeeAllComponent from "./component/seeallcomponent";
import ImageLoader from "../../../components/ImageLoader/imageloader";
import { useAuth } from "../../../contexts/Auth";

const SeeAllView = (props: any) => {
  const data = props?.route?.params;
  const isFocused = useIsFocused();
  const navigation: any = useNavigation();
  const [isGridView, setIsGridView] = useState(false);
  const [filterModal, setFilterModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [renderdata, setRenderdata] = useState(data?.data);
  const { userData, setIsGuest }: any = useContext(UserContext);
  const [sections, setSections] = useState<any>([]);
  const { authData } = useAuth();

  useEffect(() => {
    handleFilterList()
    if (data?.isFilter) {
      handleList()
    }
    // return () => {
    //   // setRenderdata([])
    // };
  }, [userData, isFocused])

  async function handleList() {
    setIsLoading(true)
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const params = {
          "q": data?.title,
        };
        const res = await apiCall('POST', apiEndPoints.SEARCH_QUERY, params, header);
        console.log("SEARCH_QUERY ~ res:", res)
        if (res?.status == 200) {
          setIsLoading(false)
          if (res?.data?.data?.length > 0) {
            setRenderdata(res.data.data)
          } else {
            setIsLoading(false)
            setRenderdata(res.data.data)
          }
        }
      } catch (error: any) {
        setIsLoading(false)
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

  async function handleFilterList() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.FILTER_LIST, null, header);
        if (res.status == 200) {
          setSections(res.data);
        }
      } catch (error: any) {
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

  const handleRenderFvrt = (index: any, id: any, isLiked: any) => {
    if (authData) {
      const renderData = renderdata;
      let data: any = [...renderData];
      data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
      setRenderdata(data);
      handleLikeDislike(id, isLiked)
    } else {
      // setIsGuest(true)
      navigation.navigate("Guest")

    }
  };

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
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };


  function handleRenderData({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleDetail(item)} style={styles.listContain}>
        <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
        {isUploadedByCurrentUser(item, userData) ? null :
          item?.attributes?.is_liked ?
            <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleRenderFvrt(index, item.id, false)}>
              <Image resizeMode="contain" style={styles.likeIconStyle} source={LIKE_IMAGE} />
            </TouchableOpacity> :
            <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleRenderFvrt(index, item.id, true)}>
              <Image resizeMode="contain" style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
            </TouchableOpacity>}
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(90) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  function handleDetail(item: any) {
    if (isUploadedByCurrentUser(item, userData)) {
      navigation.navigate("ListPreviewUpdate", { data: item, navType: 'Listings' })
    } else {
      navigation.push("ContentDetail", { data: item })
    }
  };

  async function handleAddToCart(params: any, index: number) {
    if (authData) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('POST', apiEndPoints.ADD_TO_CART + params?.id, null, header);
        if (res.status == 200) {
          const renderData = renderdata;
          let data: any = [...renderData];
          data[index]["attributes"]['in_cart'] = !data[index]["attributes"]['in_cart']
          setRenderdata(data);
          showCustomAlertMessage('Success', 'Item has been added to your cart', 'success')
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    } 
  } else {
    // setIsGuest(true);
    navigation.navigate("Guest")

  }
  }
  async function handleBuyNow(params: any, index: number) {
    if (authData) {
      try {
        const header = {
          'Content-Type': 'application/json',
          'access-token': userData?.headers['access-token'],
          'client': userData?.headers?.client,
          'uid': userData?.headers?.uid
        }
        try {
          const res = await apiCall('POST', apiEndPoints.ADD_TO_CART + params?.id, null, header);
          if (res.status == 200) {
            const renderData = renderdata;
            let data: any = [...renderData];
            data[index]["attributes"]['in_cart'] = !data[index]["attributes"]['in_cart']
            setRenderdata(data);
            navigation.navigate('Checkout', { data: params?.attributes?.uploaded_by })
          }
        } catch (error: any) {
          showCustomAlertMessage('Error', error.errors[0], 'danger');
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    } else {
      // setIsGuest(true)
      navigation.navigate("Guest")

    }
  }

  function handleGoToCart() {
    navigation.navigate("CartScreen")
  };
  function handleListData({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleDetail(item)} style={styles.listDataView}>
        <ImageBackground imageStyle={{ borderRadius: verticalScale(8) }} style={[styles.mainListHatImageStyle]} source={{ uri: item?.attributes?.picture_url }} >
          {isUploadedByCurrentUser(item, userData) ? null :
            item?.attributes?.is_liked ?
              <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleRenderFvrt(index, item.id, false)}>
                <Image resizeMode="contain" style={styles.likeUnLikeImage} source={LIKE_IMAGE} />
              </TouchableOpacity> :
              <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleRenderFvrt(index, item.id, true)}>
                <Image resizeMode="contain" style={styles.likeUnLikeImage} source={UN_LIKE_IMAGE} />
              </TouchableOpacity>}
        </ImageBackground>
        <View style={styles.contentSecondData}>
          <Text numberOfLines={1} style={[styles.contentTitle]}>{item?.attributes?.title}</Text>
          <Text numberOfLines={1} style={styles.contentDescription}>{item?.attributes?.description}</Text>
          <Text style={styles.priceTextStyle}>{item?.attributes?.price}</Text>
          {isUploadedByCurrentUser(item, userData) ? null : <View style={styles.addToCarytMainView}>
            <TouchableOpacity onPress={() => handleBuyNow(item, index)} disabled={item?.attributes?.in_cart ? true : false} style={[styles.buyNowView, { opacity: item?.attributes?.in_cart ? 0.7 : 1 }]}>
              <Text style={styles.buyNowText}>{strings.buyNowLabel}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => item?.attributes?.in_cart ? handleGoToCart() : handleAddToCart(item, index)} style={styles.addToCartView}>
              <Text style={styles.addToCartText}>{item?.attributes?.in_cart ? strings.goToCartLabel : strings.addToCartLabel}</Text>
            </TouchableOpacity>
          </View>}
          {/* <Text numberOfLines={1} style={[styles.contentTitle,{width:'60%'}]}>{item?.attributes?.title}</Text>
          <Text numberOfLines={1} style={styles.contentDescription}>{item?.attributes?.description}</Text>
          <Text style={styles.priceTextStyle}>{item?.attributes?.price}</Text>
          <View style={styles.addToCarytMainView}>
            <TouchableOpacity   onPress={() => handleBuyNow(item,index)} disabled={item?.attributes?.in_cart ? true: false} style={[styles.buyNowView,{ opacity: item?.attributes?.in_cart ? 0.7 : 1 }]}>
              <Text style={styles.buyNowText}>{strings.buyNowLabel}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => item?.attributes?.in_cart ? handleGoToCart() : handleAddToCart(item,index)} style={styles.addToCartView}>
              <Text style={styles.addToCartText}>{item?.attributes?.in_cart ? strings.goToCartLabel : strings.addToCartLabel}</Text>
            </TouchableOpacity>
          </View> */}
        </View>
      </TouchableOpacity>
    )
  };

  function handleListGridView() {
    setIsGridView(false);
  };
  function handleIsListGridView() {
    setIsGridView(true);
  };
  const renderSectionHeader = (section: string) => {
    return (
      <Text style={{ color: colors.commonWhiteColor, fontFamily: fonts.heavy }}>{section}</Text>
    )
  };


  const handleCheckboxToggle = (sectionIndex: string | number, itemIndex: string | number) => {
    const updatedOptions: any = [...sections];
    updatedOptions[sectionIndex].data[itemIndex].checked = !updatedOptions[sectionIndex].data[itemIndex].checked;
    setSections(updatedOptions);
  };

  const handleRenderItem = (item: any, sectionIndex: any, index: any) => {
    return (
      <TouchableOpacity activeOpacity={1} onPress={() => handleCheckboxToggle(sectionIndex, index)}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingTop: verticalScale(10) }}>
          <Image resizeMode="contain" style={{ width: verticalScale(24), height: verticalScale(24) }} source={item.checked ? CHECKED_BOX : UN_CHECKED_BOX} />
          <Text style={{ color: colors.commonWhiteColor, fontFamily: fonts.light, paddingLeft: verticalScale(5) }}>{item.name}</Text>
        </View>
      </TouchableOpacity>
    )
  };

  async function handleSearchKey() {
    const formattedData: any = {
      filters: {}
    };
    sections.forEach((option: { data: any[]; title: string; }) => {
      const checkedItems = option.data.filter((item: { checked: any; }) => item.checked).map((item: { name: any; }) => item.name);
      formattedData.filters[option.title.toLowerCase()] = checkedItems;
    });
    const filtersValue = formattedData.filters;
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const params = {
          "q": '',
          "filters": filtersValue
        };
        const res = await apiCall('POST', apiEndPoints.SEARCH_QUERY, params, header);
        if (res?.status == 200) {
          if (res?.data?.data?.length > 0) {
            setRenderdata(res?.data?.data)
          } else {
            setRenderdata(data?.data)
          }
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleFilter() {
    handleSearchKey();
    setFilterModal(false);
  };
  function handleFilterModal() {
    setFilterModal(true);
  };

  return (
    <View style={{ flex: 1 }}>
      <SeeAllComponent
        isGridView={isGridView}
        data={data}
        isLoading={isLoading}
        handleListGridView={handleListGridView}
        handleIsListGridView={handleIsListGridView}
        handleRenderData={handleRenderData}
        handleListData={handleListData}
        handleFilterModal={handleFilterModal}
        renderdata={renderdata}
      />

      <Modal
        isVisible={filterModal}
        style={{ margin: 0 }}
        onBackdropPress={() => setFilterModal(false)}
      >
        <View style={{ justifyContent: 'flex-end', height: '100%', backgroundColor: colors.primaryThemeGradient }}>
          <View style={styles.deletModalMainContainer}>
            <View style={styles.firstModalContainer}>
              <View style={{ flex: 2 }}>
                <TouchableOpacity onPress={() => setFilterModal(false)}>
                  <Image style={{ width: verticalScale(25), height: verticalScale(25) }} source={BACK_ICON} />
                </TouchableOpacity>
              </View>
              <View style={{ flex: 4 }}>
                <Text style={{ color: colors.commonWhiteColor, fontFamily: fonts.heavy, fontSize: verticalScale(20) }}>Search by filter</Text>
              </View>
            </View>
            <View style={styles.modalSecondContainer}>
              <FlatList
                data={sections}
                horizontal={false}
                numColumns={2}
                contentContainerStyle={{ paddingHorizontal: verticalScale(10) }}
                columnWrapperStyle={{ justifyContent: 'space-between' }}
                keyExtractor={(section, sectionIndex) => sectionIndex.toString()}
                renderItem={(item) => {
                  return (
                    <View style={{ paddingHorizontal: 20, width: '60%' }}>
                      <View style={{ paddingTop: 15 }}>
                        {renderSectionHeader(item?.item?.title)}
                      </View>
                      {item?.item?.data.map((val: any, index: any) => handleRenderItem(val, item.index, index))}
                    </View>
                  )
                }}
              />
            </View>
            <View style={styles.buttonContainer}>
              <Button
                buttonText={strings.applyFilterLabel}
                buttonType={'primary'}
                onPress={handleFilter}
                style={{ marginTop: verticalScale(20) }}
              />
            </View>
          </View>

        </View>
      </Modal>

    </View>
  );
};
export default SeeAllView;
