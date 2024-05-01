import React, { useContext, useEffect, useState } from "react";
import { FlatList, Image, ImageBackground, ScrollView, Text, TouchableOpacity, View } from "react-native";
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
  const [isFiltered, setIsFiltered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [loadingNextPage, setLoadingNextPage] = useState(false);

  const [hasNextPage, setHasNextPage] = useState(false);

  const [renderdata, setRenderdata] = useState<any>([]);
  const { userData }: any = useContext(UserContext);
  const [sections, setSections] = useState<any>([]);
  const { authData } = useAuth();
  const [currentFilterItem, setCurrentFilterItem] = useState();
  const [currentFilterIndex, setCurrentFilterIndex] = useState<any>();

  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    handleFilterList()
    if (data?.isFilter) {
      handleList()
    }
    if (data?.status) {
      handleSeeAllContent()
    } else {
      setRenderdata(data?.data)
    }
    return () => {
      setIsFiltered(false)
      setRenderdata([]);
    };
  }, [userData])

  useEffect(() => {
    handleFilterList()

    if (data?.isFilter) {
      handleLists()
    }
    if (data?.status) {
      handleSeeAllContents()
    } else {
      setRenderdata(data?.data)
    }
     return () => {
      setIsFiltered(false)
      setRenderdata([]);
    };
  }, [userData,isFocused])

  async function handleLists(page = 1) {
    page == 1 ? setIsLoading(true) : setLoading(false);
    setLoading(true);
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
        const res = await apiCall('POST', apiEndPoints.SEARCH_QUERY + '?page=' + `${page}`, params, header);
        if (res?.status == 200) {
          setIsLoading(false)
          if (res?.data?.data?.length > 0) {
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            setRenderdata(res?.data?.data);
            setLoading(false);
            
          } else {
            setLoading(false);
            setIsLoading(false)
            setRenderdata(res.data.data)
          }
        }
      } catch (error: any) {
        setLoading(false);
        setIsLoading(false)
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      setLoading(false);
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };
  async function handleList(page = 1) {
    page == 1 ? setIsLoading(true) : setLoading(false);
    setLoading(true);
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
        const res = await apiCall('POST', apiEndPoints.SEARCH_QUERY + '?page=' + `${page}`, params, header);
        if (res?.status == 200) {
          setIsLoading(false)
          if (res?.data?.data?.length > 0) {

            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            const dataArr = [...renderdata, ...res?.data?.data];
            setRenderdata(dataArr);
            if (res?.data?.pagination?.has_next_page) {
              setPage(page + 1);
            }
            setLoading(false);
            
          } else {
            setLoading(false);
            setIsLoading(false)
            setRenderdata(res.data.data)
          }
        }
      } catch (error: any) {
        setLoading(false);
        setIsLoading(false)
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      setLoading(false);
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };



  function handleLoadMore() {
    if (data?.isFilter) {
      if (loadingNextPage) {
        handleList(page)
      } else {
        setPage(1)
      };
    } else {
      if (loadingNextPage) {
        handleSeeAllContent(page)
      } else {
        setPage(1)
      };
    }
  }


  async function handleSeeAllContents(page = 1) {
    page == 1 ? setIsLoading(true) : setLoading(false);
    setLoading(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        if (data?.status == 1) {
          const res = await apiCall('POST', apiEndPoints.SUGGESTED_FOR_YOU_FILTER + '?page=' + `${page}`, null, header);
          if (res.status == 200) {
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            setRenderdata(res?.data?.data);
            if (res?.data?.pagination?.has_next_page) {
              setPage(1);
            }
            setLoading(false);
            setIsLoading(false)
          }
        } else if (data?.status == 2) {
          const res = await apiCall('POST', apiEndPoints.RECENT_VIEWED_FILTER + '?page=' + `${page}`, null, header);
          if (res.status == 200) {
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            setRenderdata(res?.data?.data);
            if (res?.data?.pagination?.has_next_page) {
              setPage(1);
            }
            setLoading(false);
            setIsLoading(false)
          }
        } else if (data?.status == 3) {
          const res = await apiCall('POST', apiEndPoints.MOST_LIKED_FILTER + '?page=' + `${page}`, null, header);
          if (res.status == 200) {
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            setRenderdata(res?.data?.data);
            if (res?.data?.pagination?.has_next_page) {
              setPage(1);
            }
            setLoading(false);
            setIsLoading(false)
          }
        } else if (data?.status == 4) {
          const res = await apiCall('POST', apiEndPoints.MY_LIKED_FILTER + '?page=' + `${page}`, null, header);
          if (res.status == 200) {
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            setRenderdata(res?.data?.data);
            if (res?.data?.pagination?.has_next_page) {
              setPage(1);
            }
            setLoading(false);
            setIsLoading(false)
          }
        }
        else if (data?.status == 6) {
          const res = await apiCall('GET', apiEndPoints.OTHER_USER_ACTIVE_LISTING + data?.otheruserID + '/active_listings' + '?page=' + `${page}`, null, header);
          if (res.status == 200) {
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            setRenderdata(res?.data?.data);
            if (res?.data?.pagination?.has_next_page) {
              setPage(1);
            }
            setLoading(false);
            setIsLoading(false)
          }
        }
      } catch (error: any) {
        setIsLoading(false)
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      setIsLoading(false)
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    } finally {
      setLoading(false);
    }
  }
  async function handleSeeAllContent(page = 1) {
    page == 1 ? setIsLoading(true) : setLoading(false);
    setLoading(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        if (data?.status == 1) {
          const res = await apiCall('POST', apiEndPoints.SUGGESTED_FOR_YOU_FILTER + '?page=' + `${page}`, null, header);
          if (res.status == 200) {
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            const dataArr = [...renderdata, ...res?.data?.data];
               const uniqueIds = new Set();
            const uniqueDataArray:any = [];
            dataArr.forEach((item:any) => {
              if (!uniqueIds.has(item.id)) {
                uniqueIds.add(item.id);
                uniqueDataArray.push(item);
              }
            });
            setRenderdata(uniqueDataArray);
            if (res?.data?.pagination?.has_next_page) {
              setPage(page + 1);
            }
            setLoading(false);
            setIsLoading(false)
          }
        } else if (data?.status == 2) {
          const res = await apiCall('POST', apiEndPoints.RECENT_VIEWED_FILTER + '?page=' + `${page}`, null, header);
          if (res.status == 200) {
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            const dataArr = [...renderdata, ...res?.data?.data];
               const uniqueIds = new Set();
            const uniqueDataArray:any = [];
            dataArr.forEach((item:any) => {
              if (!uniqueIds.has(item.id)) {
                uniqueIds.add(item.id);
                uniqueDataArray.push(item);
              }
            });
            setRenderdata(uniqueDataArray);
            if (res?.data?.pagination?.has_next_page) {
              setPage(page + 1);
            }
            setLoading(false);
            setIsLoading(false)
          }
        } else if (data?.status == 3) {
          const res = await apiCall('POST', apiEndPoints.MOST_LIKED_FILTER + '?page=' + `${page}`, null, header);
          if (res.status == 200) {
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            const dataArr = [...renderdata, ...res?.data?.data];
            const uniqueIds = new Set();
            const uniqueDataArray:any = [];
            dataArr.forEach((item:any) => {
              if (!uniqueIds.has(item.id)) {
                uniqueIds.add(item.id);
                uniqueDataArray.push(item);
              }
            });
            setRenderdata(uniqueDataArray);
            if (res?.data?.pagination?.has_next_page) {
              setPage(page + 1);
            }
            setLoading(false);
            setIsLoading(false)
          }
        } else if (data?.status == 4) {
          const res = await apiCall('POST', apiEndPoints.MY_LIKED_FILTER + '?page=' + `${page}`, null, header);
          if (res.status == 200) {
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            const dataArr = [...renderdata, ...res?.data?.data];
            const uniqueIds = new Set();
            const uniqueDataArray:any = [];
            dataArr.forEach((item:any) => {
              if (!uniqueIds.has(item.id)) {
                uniqueIds.add(item.id);
                uniqueDataArray.push(item);
              }
            });
            setRenderdata(uniqueDataArray);
            if (res?.data?.pagination?.has_next_page) {
              setPage(page + 1);
            }
            setLoading(false);
            setIsLoading(false)
          }
        }
        else if (data?.status == 6) {
          const res = await apiCall('GET', apiEndPoints.OTHER_USER_ACTIVE_LISTING + data?.otheruserID + '/active_listings' + '?page=' + `${page}`, null, header);
          if (res.status == 200) {
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            const dataArr = [...renderdata, ...res?.data?.data];
            const uniqueIds = new Set();
            const uniqueDataArray:any = [];
            dataArr.forEach((item:any) => {
              if (!uniqueIds.has(item.id)) {
                uniqueIds.add(item.id);
                uniqueDataArray.push(item);
              }
            });
            setRenderdata(uniqueDataArray);
            if (res?.data?.pagination?.has_next_page) {
              setPage(page + 1);
            }
            setLoading(false);
            setIsLoading(false)
          }
        }
      } catch (error: any) {
        setIsLoading(false)
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      setIsLoading(false)
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    } finally {
      setLoading(false);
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
          setCurrentFilterItem(res?.data[0]?.title)
          setCurrentFilterIndex(0);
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
      setRenderdata([]);
      setPage(1);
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
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  function handleDetail(item: any) {
    if (isUploadedByCurrentUser(item, userData)) {
      setPage(1);
      setRenderdata([]);
      navigation.navigate("ListPreviewUpdate", { data: item, navType: 'Listings' })
    } else {
      setPage(1);
      setRenderdata([]);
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
      setPage(1);
    setRenderdata([]);
      navigation.navigate("Guest")

    }
  };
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
            setPage(1);
    setRenderdata([]);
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
      setPage(1);
    setRenderdata([]);
      navigation.navigate("Guest")

    }
  };

  function handleGoToCart() {
    setPage(1);
    setRenderdata([]);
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
          {!item?.attributes?.available ?
            <></>
            :
            isUploadedByCurrentUser(item, userData) ? null :
              <View style={styles.addToCarytMainView}>
                <TouchableOpacity onPress={() => handleBuyNow(item, index)} disabled={item?.attributes?.in_cart ? true : false} style={[styles.buyNowView, { opacity: item?.attributes?.in_cart ? 0.7 : 1 }]}>
                  <Text style={styles.buyNowText}>{strings.buyNowLabel}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => item?.attributes?.in_cart ? handleGoToCart() : handleAddToCart(item, index)} style={styles.addToCartView}>
                  <Text style={styles.addToCartText}>{item?.attributes?.in_cart ? strings.goToCartLabel : strings.addToCartLabel}</Text>
                </TouchableOpacity>
              </View>}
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
    updatedOptions[currentFilterIndex].data[itemIndex].checked = !updatedOptions[currentFilterIndex].data[itemIndex].checked;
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

    let hasNonEmptyArray = false;

    for (const key in filtersValue) {
      if (filtersValue.hasOwnProperty(key) && Array.isArray(filtersValue[key]) && filtersValue[key].length > 0) {
        hasNonEmptyArray = true;
        break;
      }
    }

    if (!hasNonEmptyArray) {
      setIsFiltered(false)
    }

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
        if (data?.status == 1) {
          const res = await apiCall('POST', apiEndPoints.SUGGESTED_FOR_YOU_FILTER, params, header);
          if (res?.status == 200) {
            if (res?.data?.data?.length > 0) {
              setRenderdata(res?.data?.data)
            } else {
              setRenderdata(data?.data)
            }
          }
        } else if (data?.status == 2) {
          const res = await apiCall('POST', apiEndPoints.RECENT_VIEWED_FILTER, params, header);
          if (res?.status == 200) {
            if (res?.data?.data?.length > 0) {
              setRenderdata(res?.data?.data)
            } else {
              setRenderdata(data?.data)
            }
          }
        } else if (data?.status == 3) {
          const res = await apiCall('POST', apiEndPoints.MOST_LIKED_FILTER, params, header);
          if (res?.status == 200) {
            if (res?.data?.data?.length > 0) {
              setRenderdata(res?.data?.data)
            } else {
              setRenderdata(data?.data)
            }
          }
        } else if (data?.status == 4) {
          const res = await apiCall('POST', apiEndPoints.MY_LIKED_FILTER, params, header);
          if (res?.status == 200) {
            if (res?.data?.data?.length > 0) {
              setRenderdata(res?.data?.data)
            } else {
              setRenderdata(data?.data)
            }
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
    setIsFiltered(true);
    handleSearchKey();
    setFilterModal(false);
  };
  function handleFilterModal() {
    setFilterModal(true);
  };

  function handleClearFilter() {
    const updatedOption = sections.map((option: any) => ({
      ...option,
      data: option?.data?.map((item: any) => ({
        ...item,
        checked: false,
      })),
    }));
    setSections(updatedOption);
  }

  const dataArr = sections.filter((value: any) => value?.title === currentFilterItem);

  function handleFilterIndex(index: any, item: any) {
    setCurrentFilterItem(item);
    setCurrentFilterIndex(index);
  };

  async function handleRemoveFilterItem(item: any, index: number, val: any) {

    let updatedOptionsArray = sections.map((value: any, i: any) => {
      let res = value.data;
      const updatedOptionData = res.map((el: any) => {
        if (el.name == item.name && value.title === val) {
          el.checked = false;
        }
        return el;
      }
      )
      return { ...value, data: updatedOptionData };
    })
    let checkedCount = 0;
    updatedOptionsArray.forEach((optionGroup: { data: any[]; }) => {
      optionGroup.data.forEach((option: { checked: any; }) => {
        if (option.checked) {
          checkedCount++;
        }
      });
    });

    setSections(updatedOptionsArray);

    const formattedData: any = {
      filters: {}
    };
    updatedOptionsArray.forEach((option: { data: any[]; title: string; }) => {
      const checkedItems = option.data.filter((item: { checked: any; }) => item.checked).map((item: { name: any; }) => item.name);
      formattedData.filters[option.title.toLowerCase()] = checkedItems;
    });
    const filtersValue = formattedData.filters;

    if (checkedCount == 0) {
      setIsFiltered(false)
    }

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
        if (data?.status == 1) {
          const res = await apiCall('POST', apiEndPoints.SUGGESTED_FOR_YOU_FILTER, params, header);
          console.log("SUGGESTED_FOR_YOU_FILTER ~ res:", res)
          if (res?.status == 200) {
            if (res?.data?.data?.length > 0) {
              setRenderdata(res?.data?.data)
            } else {
              setRenderdata(data?.data)
            }
          }
        } else if (data?.status == 2) {
          const res = await apiCall('POST', apiEndPoints.RECENT_VIEWED_FILTER, params, header);
          console.log("RECENT_VIEWED_FILTER ~ res:", res)

          if (res?.status == 200) {
            if (res?.data?.data?.length > 0) {
              setRenderdata(res?.data?.data)
            } else {
              setRenderdata(data?.data)
            }
          }
        } else if (data?.status == 3) {

          const res = await apiCall('POST', apiEndPoints.MOST_LIKED_FILTER, params, header);
          console.log("MOST_LIKED_FILTER ~ res:", res)

          if (res?.status == 200) {
            if (res?.data?.data?.length > 0) {
              setRenderdata(res?.data?.data)
            } else {
              setRenderdata(data?.data)
            }
          }
        } else if (data?.status == 4) {
          const res = await apiCall('POST', apiEndPoints.MY_LIKED_FILTER, params, header);
          console.log("MY_LIKED_FILTER ~ res:", res)

          if (res?.status == 200) {
            if (res?.data?.data?.length > 0) {
              setRenderdata(res?.data?.data)
            } else {
              setRenderdata(data?.data)
            }
          }
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <SeeAllComponent
        isGridView={isGridView}
        handleRemoveFilterItem={handleRemoveFilterItem}
        sections={sections}
        data={data}
        isLoading={isLoading}
        handleListGridView={handleListGridView}
        handleIsListGridView={handleIsListGridView}
        handleRenderData={handleRenderData}
        handleListData={handleListData}
        handleFilterModal={handleFilterModal}
        handleLoadMore={handleLoadMore}
        loading={loading}
        renderdata={renderdata}
        isFiltered={isFiltered}
        isFilter={data?.isFilter}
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
              <TouchableOpacity onPress={() => handleClearFilter()} style={{ flex: 1, alignItems: 'flex-end', justifyContent: 'center', height: verticalScale(30) }}>
                <Text style={{ color: colors.primaryRedColor, fontFamily: fonts.heavy, fontSize: verticalScale(12) }}>Clear All</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalSecondContainer}>
              {/* <FlatList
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
              /> */}
              <View style={{ flexDirection: 'row', paddingHorizontal: verticalScale(20) }}>
                <View style={{ alignItems: 'flex-end' }}>
                  {sections?.length > 0 && sections?.map((item: any, index: any) => {
                    const data = item?.data?.filter((value: any) => value.checked === true)
                    return (
                      <TouchableOpacity onPress={() => handleFilterIndex(index, item?.title)} style={{ backgroundColor: colors.inputLabelColor, borderWidth: 0.5, paddingVertical: 20, paddingHorizontal: 30, width: '100%' }}>
                        {renderSectionHeader(item?.title)}
                        {data?.length > 0 && <View style={{ backgroundColor: colors.primaryRedColor, height: 20, width: 20, alignItems: 'center', justifyContent: 'center', borderRadius: 20, position: 'absolute', top: 20, right: 5 }} >
                          <Text style={{ color: colors.commonWhiteColor, fontFamily: fonts.heavy, fontSize: verticalScale(13) }}>{data?.length}</Text>
                        </View>}
                      </TouchableOpacity>
                    )
                  })}
                </View>
                <ScrollView>
                  {dataArr?.length > 0 && dataArr?.map((item: any, index: any) => {
                    return (
                      <View style={{ paddingHorizontal: 20 }}>
                        {item?.data?.map((val: any, index: any) => handleRenderItem(val, item?.index, index))}
                      </View>
                    )
                  })}
                </ScrollView>
              </View>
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
