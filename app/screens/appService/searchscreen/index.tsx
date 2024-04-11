import React, { useContext, useEffect, useState } from "react";
import { Alert, FlatList, Image, Keyboard, ScrollView, Text, TouchableOpacity, View } from "react-native";
import SearchScreenView from "./components/searchscreen";
import { colors } from "../../../theme/colors";
import { RIGHT_ARROW, UN_LIKE_IMAGE, LINE_IMAGE, BACK_ICON, CHECKED_BOX, UN_CHECKED_BOX, LIKE_IMAGE, HAT_TYPES_OVERLAY } from "../../../theme/constantImages";
import styles from "./components/styles";
import SearchingHats from "./components/searchinghats";
import { verticalScale } from "../../../utils/scale";
import { fonts } from "../../../theme/Fonts";
import Modal from "react-native-modal";
import strings from "../../../components/locales";
import Button from "../../../components/Button";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import ImageLoader from "../../../components/ImageLoader/imageloader";
import { useAuth } from "../../../contexts/Auth";
import StarRating from "../../../components/RatingComponent/Rating";
import { isUploadedByCurrentUser } from "../../../utils/httpClient";

const SearchScreen = (props: any) => {
  const { userData, setProductData }: any = useContext(UserContext);
  const navigation: any = useNavigation();
  const [isLoading, setIsLoading] = useState(true);
  const [searchInput, setSearchInput] = useState('');
  const [showSearch, setShowSearch] = useState(0);
  const [filteredData, setFilteredData] = useState(false);
  const [filterModal, setFilterModal] = useState(false);
  const [suggestedForYou, setSuggestedForYou] = useState([]);
  const [hatTypes, setHatTypes] = useState([]);
  const [recentViewed, setRecentViewed] = useState([]);
  const [popularList, setPopularList] = useState([]);
  const [recentData, setRecentData] = useState();
  const [isLiked, setIsLiked] = useState(false);
  const [filterData, setfilterData] = useState([]);
  const isFocused = useIsFocused();
  const [sections, setSections] = useState<any>([]);
  const [peopleFilterData, setPeopleFilterData] = useState<any>([]);
  const [filterTabs, setFilterTabs] = useState(1);
  const [cartItemCount, setCartItemCount] = useState(0);
  const [hatTypesLabel, setHatTypesLabel] = useState('');
  const [currentFilterItem, setCurrentFilterItem] = useState();
  const [currentFilterIndex, setCurrentFilterIndex] = useState<any>();
  const [recentViewedLabel, setRecentViewedLabel] = useState('');
  const [suggestedForYouLabel, setSuggestedForYouLabel] = useState('');
  const [loadingNextPage, setLoadingNextPage] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);


  const { authData } = useAuth();

  useEffect(() => {
    handleList();
    handleFilterList();
  }, [searchInput, isFocused]);

  async function handleList() {
    // setIsLoading(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.SEARCH_LIST, null, header);
        if (res.status == 200) {
          setIsLoading(false);
          setHatTypes(res?.data?.data?.hat_types);
          setRecentViewed(res?.data?.data?.recently_viewed);
          setSuggestedForYou(res?.data?.data?.suggested_for_you);
          setPopularList(res?.data?.data?.popular_queries);
          setRecentData(res?.data?.data?.recent_queries);
          setCartItemCount(res?.data?.data?.my_cart_items_count);
          setProductData(res?.data?.data?.my_cart_items_count)
          setHatTypesLabel(res?.data?.metadata?.section_names?.search_page_suggested_hat_types)
          setSuggestedForYouLabel(res?.data?.metadata?.section_names?.search_page_suggested_for_you);
          setRecentViewedLabel(res?.data?.metadata?.section_names?.search_page_recently_viewed);
        }
      } catch (error: any) {
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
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
        setIsLoading(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  const handleRecentFvrt = (index: any, id: any, isLiked: any) => {
    if (authData) {
      let data: any = [...recentViewed];
      data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
      if (isLiked) {
        let suggest: any = [...suggestedForYou];
        let arr = suggest.filter((item: any) => {
          if (item.id == id) {
            let arr = item;
            arr.attributes.is_liked = true
            return { ...arr }
          } else {
            return item
          }
        });
        setSuggestedForYou(arr);

      } else {
        let suggest: any = [...suggestedForYou];
        let arr = suggest.filter((item: any) => {
          if (item.id == id) {
            let arr = item;
            arr.attributes.is_liked = false
            return { ...arr }
          } else {
            return item
          }
        });
        setSuggestedForYou(arr);
      }
      setRecentViewed(data);
      handleLikeDislike(id, isLiked)
    } else {
      navigation.navigate("Guest")
      // setIsGuest(true)
    }
  };


  function handleSuggestedFvrt(index: any, id: any, isLiked: any) {
    if (authData) {
      let data: any = [...suggestedForYou];
      data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
      if (isLiked) {
        let suggest: any = [...suggestedForYou];
        let arr = suggest.filter((item: any) => {
          if (item.id == id) {
            let arr = item;
            arr.attributes.is_liked = true
            return { ...arr }
          } else {
            return item
          }
        });
        setRecentViewed(arr);
      } else {
        let recent: any = [...recentViewed];
        let arr = recent.filter((item: any) => {
          if (item.id == id) {
            let arr = item;
            arr.attributes.is_liked = false
            return { ...arr }
          } else {
            return item
          }
        });
        setRecentViewed(arr);
      }
      setSuggestedForYou(data);
      handleLikeDislike(id, isLiked)
    } else {
      // setIsGuest(true)
      navigation.navigate("Guest")

    }
  };

  function handleFilterFvrt(index: any, id: any, isLiked: any) {
    if (authData) {
      let data: any = [...filterData];
      data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
      setFilteredData(data);
      handleLikeDislike(id, isLiked)
    } else {
      // setIsGuest(true)
      navigation.navigate("Guest")

    }
  }

  function handleDetail(item: any) {
    if (authData) {
      if (isUploadedByCurrentUser(item, userData)) {
        navigation.navigate("ListPreviewUpdate", { data: item, navType: 'Listings' })
      } else {
        navigation.push("ContentDetail", { data: item })
      }
    } else {
      navigation.navigate("Guest")
    }

  }

  function handleRecentViewed({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleDetail(item)} style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
          {isUploadedByCurrentUser(item, userData) ? null :
            item?.attributes?.is_liked ?
              <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleRecentFvrt(index, item.id, false)}>
                <Image resizeMode="contain" style={styles.likeIconStyle} source={LIKE_IMAGE} />
              </TouchableOpacity> :
              <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleRecentFvrt(index, item.id, true)}>
                <Image resizeMode="contain" style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
              </TouchableOpacity>}
        </View>
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle}>{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  function handleSuggestedForYou({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleDetail(item)} style={styles.listContain}>
        <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
        {item?.attributes?.is_liked ? <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleSuggestedFvrt(index, item.id, false)}>
          <Image resizeMode="contain" style={styles.likeIconStyle} source={LIKE_IMAGE} />
        </TouchableOpacity> :
          <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleSuggestedFvrt(index, item.id, true)}>
            <Image resizeMode="contain" style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
          </TouchableOpacity>}
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  function handleHatTypesItem(item: any, title: any) {
    navigation.navigate("SeeAllScreen", { data: item, title: title, isFilter: true })
  }
  function handleHatTypes({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleHatTypesItem(item, item?.attributes?.name)} style={styles.lookinForNewMainContain}>
        <ImageLoader mainImageStyle={styles.hatImageLookingFor} source={{ uri: item?.attributes?.picture_url }} />
        <Image style={styles.rightArrowStyle} source={RIGHT_ARROW} />
        <View style={styles.mainContainerLookingOffer}>
          <Image style={styles.hatImageLookingFor} source={HAT_TYPES_OVERLAY} />
          <View style={styles.descrptnView}>
            <Text style={styles.offerMainBoldHeading}>{item?.attributes?.name}</Text>
            <Text numberOfLines={2} style={styles.offerUpToText}>{item?.attributes?.description}</Text>
          </View>
        </View>
      </TouchableOpacity>
    )
  };

  function handleRecentData({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleRecentPopularSearch(item,1)} style={{ paddingHorizontal: verticalScale(20), paddingTop: verticalScale(20) }}>
        <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(14), color: colors.blackCommonColor, textTransform: 'capitalize' }}>{item}</Text>
        <Image style={[styles.borderStyles, { width: '100%' }]} source={LINE_IMAGE} />
      </TouchableOpacity>
    )
  }
  function handlePopularList({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleRecentPopularSearch(item,1)} style={{ paddingHorizontal: verticalScale(20), paddingTop: verticalScale(20) }}>
        <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(14), color: colors.blackCommonColor, textTransform: 'capitalize' }}>{item}</Text>
        <Image style={[styles.borderStyles, { width: '100%' }]} source={LINE_IMAGE} />
      </TouchableOpacity>
    )
  }

  function handleSearchBar() {
    setFilteredData(false);
    setShowSearch(1);
  };
  function handleBack() {
    setfilterData([])
    setSearchInput('');
    setShowSearch(0);
    // Loop through the initialOption array and reset the 'checked' property to false
    const updatedOptions = sections.map((optionGroup: any) => {
      const updatedOptionData = optionGroup.data.map((option: any) => ({
        ...option,
        checked: false,
      }));
      return {
        ...optionGroup,
        data: updatedOptionData,
      };
    });
    setSections(updatedOptions)
  };
  function handleFilterModal() {
    setFilterModal(true);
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
          <Text numberOfLines={1} style={{ color: colors.commonWhiteColor, fontFamily: fonts.light, paddingLeft: verticalScale(5), textTransform: 'capitalize' }}>{item.name}</Text>
        </View>
      </TouchableOpacity>
    )
  };

  const renderSectionHeader = (section: string) => {
    return (
      <Text style={{ color: colors.commonWhiteColor, fontFamily: fonts.heavy, textTransform: 'capitalize' }}>{section}</Text>
    )
  };

  function handleFilter() {
    handleSearchKey('isFilter');
    setFilteredData(true);
    setFilterModal(false);
    setfilterData([])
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
    if (checkedCount) {
      setFilteredData(true);
    } else {
      setFilteredData(false);
    }
    setSections(updatedOptionsArray);

    const formattedData: any = {
      filters: {}
    };
    updatedOptionsArray.forEach((option: { data: any[]; title: string; }) => {
      const checkedItems = option.data.filter((item: { checked: any; }) => item.checked).map((item: { name: any; }) => item.name);
      formattedData.filters[option.title.toLowerCase()] = checkedItems;
    });
    const filtersValue = formattedData.filters;
    setFilteredData(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const params = {
          "q": searchInput ? searchInput : '',
          "filters": filtersValue
        };
        const res = await apiCall('POST', apiEndPoints.SEARCH_QUERY+ '?page=' + `${page}`, params, header);
        if (res.status == 200) {
          // setSearchInput('')
          if (res.data.data.length > 0) {

            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            const dataArr:any = [...filterData, ...res?.data?.data];
            setfilterData(dataArr);
            if (res?.data?.pagination?.has_next_page) {
              setPage(page + 1);
            }
            setLoading(false);
            setIsLoading(false);

          } else {
            if (searchInput.length > 0) {
              setFilteredData(true)
            } else {
              // setFilteredData(false)
            }
            // setfilterData(res.data.data)

            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            const dataArr:any = [...filterData, ...res?.data?.data];
            setfilterData(dataArr);
            if (res?.data?.pagination?.has_next_page) {
              setPage(page + 1);
            }
            setLoading(false);
            setIsLoading(false);

          }
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleClearValue() {
    setSearchInput('');
    setFilterTabs(1);
    setFilteredData(false);
    setfilterData([])
  };

  function handleProfile(params: any) {
    if (authData) {
      if (params?.id == userData?.data?.data?.id) {
        navigation.navigate("Profile")
      } else {
        const contentData = params;
        navigation.navigate("OtherUserProfile", { data: contentData })
      }
    } else {
      navigation.navigate("Guest")
    }
  };

  function handlefilterData({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleDetail(item)} style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
          {isUploadedByCurrentUser(item, userData) ? null :
            item?.attributes?.is_liked ? <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleFilterFvrt(index, item.id, false)}>
              <Image resizeMode="contain" style={styles.likeIconStyle} source={LIKE_IMAGE} />
            </TouchableOpacity> :
              <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleFilterFvrt(index, item.id, true)}>
                <Image resizeMode="contain" style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
              </TouchableOpacity>}
        </View>
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  function handlePeopleFilterData({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleProfile(item)} style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes.profile_picture_url }} />
        </View>
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes.name}</Text>
        <StarRating resizeMode={'contain'} starStyle={{ width: 15, height: 15, marginRight: 5 }} disable={true} totalStars={5} selectedStars={item?.attributes?.rating} onRate={(e: any) => { }} />
      </TouchableOpacity>
    )
  };
  function handleCart() {
    if (authData) {
      navigation.navigate("CartScreen")
    } else {
      // setIsGuest(true)
      navigation.navigate("Guest")
    }
  }

  async function handleRecentPopularSearch(query: any,page = 1) {
    page == 1 ? setIsLoading(true) : setLoading(false);
    setSearchInput(query)
    const formattedData: any = {
      filters: {}
    };
    sections.forEach((option: { data: any[]; title: string; }) => {
      const checkedItems = option.data.filter((item: { checked: any; }) => item.checked).map((item: { name: any; }) => item.name);
      formattedData.filters[option.title.toLowerCase()] = checkedItems;
    });
    const filtersValue = formattedData.filters;
    setFilteredData(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const params = {
          "q": query,
          "filters": filtersValue
        };
        const res = await apiCall('POST', apiEndPoints.SEARCH_QUERY + '?page=' + `${page}`, params, header);
        if (res.status == 200) {

            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            const dataArr:any = [...filterData, ...res?.data?.data];
            setfilterData(dataArr);
            if (res?.data?.pagination?.has_next_page) {
              setPage(page + 1);
            }
            setLoading(false);
            setIsLoading(false);

        }
      } catch (error: any) {
        setIsLoading(false);
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      setIsLoading(false);
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };
  async function handleSearchKey(funType: any) {
    setfilterData([])
    setIsLoading(true);
    if (searchInput.length > 0) {
      const formattedData: any = {
        filters: {}
      };
      sections.forEach((option: { data: any[]; title: string; }) => {
        const checkedItems = option.data.filter((item: { checked: any; }) => item.checked).map((item: { name: any; }) => item.name);
        formattedData.filters[option.title.toLowerCase()] = checkedItems;
      });
      const filtersValue = formattedData.filters;
      setFilteredData(true);
      try {
        const header = {
          'Content-Type': 'application/json',
          'access-token': userData?.headers['access-token'],
          'client': userData?.headers?.client,
          'uid': userData?.headers?.uid
        }
        try {
          const params = {
            "q": searchInput ? searchInput : '',
            "filters": filtersValue
          };
          const res = await apiCall('POST', apiEndPoints.SEARCH_QUERY+ '?page=' + `${page}`, params, header);
          if (res.status == 200) {
            setFilterTabs(1)
            setIsLoading(false);
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            const dataArr:any = [...filterData, ...res?.data?.data];
            setfilterData(dataArr);
            if (res?.data?.pagination?.has_next_page) {
              setPage(page + 1);
            }
            setLoading(false);
          }
        } catch (error: any) {
          setIsLoading(false);
          // showCustomAlertMessage('Error', error.errors[0], 'danger');
        }
      } catch (error: any) {
        setIsLoading(false);
        // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    } else if (funType === 'isFilter') {
      const formattedData: any = {
        filters: {}
      };
      sections.forEach((option: { data: any[]; title: string; }) => {
        const checkedItems = option.data.filter((item: { checked: any; }) => item.checked).map((item: { name: any; }) => item.name);
        formattedData.filters[option.title.toLowerCase()] = checkedItems;
      });
      const filtersValue = formattedData.filters;
      setFilteredData(true);
      try {
        const header = {
          'Content-Type': 'application/json',
          'access-token': userData?.headers['access-token'],
          'client': userData?.headers?.client,
          'uid': userData?.headers?.uid
        }
        try {
          const params = {
            "filters": filtersValue
          };
          const res = await apiCall('POST', apiEndPoints.SEARCH_QUERY + '?page=' + `${page}`, params, header);
          if (res.status == 200) {
            setFilterTabs(1)
            setIsLoading(false);
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            const dataArr:any = [...filterData, ...res?.data?.data];
            setfilterData(dataArr);
            if (res?.data?.pagination?.has_next_page) {
              setPage(page + 1);
            }
            setLoading(false);

          }
        } catch (error: any) {
          setIsLoading(false);
          showCustomAlertMessage('Error', error.errors[0], 'danger');
        }
      } catch (error: any) {
        setIsLoading(false);
        // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    }
  };

  function handleInputSearchKey(e: any) {
    setSearchInput(e);
    if (!e.length) {
      setFilteredData(false);
    }
  };
  function handleSeeAll(data: any, title: any, status:any) {
    navigation.navigate("SeeAllScreen", { title: title, status: status })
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

  async function handleFilterTabs(params: any) {
    console.log("🚀 ~ handleFilterTabs ~ params:", params)
    Keyboard.dismiss();
    if (params == 2) {
      setFilterTabs(params)
      setIsLoading(true)
      try {
        const header = {
          'Content-Type': 'application/json',
          'access-token': userData?.headers['access-token'],
          'client': userData?.headers?.client,
          'uid': userData?.headers?.uid
        }
        try {
          const res = await apiCall('GET', apiEndPoints.PEOPLE_SEARCHING + "?query=" + searchInput, null, header);
          if (res.status == 200) {
            setIsLoading(false)
            setPeopleFilterData(res?.data?.data)
          }
        } catch (error: any) {
          setIsLoading(false)
          // showCustomAlertMessage('Error', error.errors[0], 'danger');
        }
      } catch (error: any) {
        setIsLoading(false);
        // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    } else {
      setFilterTabs(params)
      try {
        const formattedData: any = {
          filters: {}
        };
        sections.forEach((option: { data: any[]; title: string; }) => {
          const checkedItems = option.data.filter((item: { checked: any; }) => item.checked).map((item: { name: any; }) => item.name);
          formattedData.filters[option.title.toLowerCase()] = checkedItems;
        });
        const filtersValue = formattedData.filters;
        const header = {
          'Content-Type': 'application/json',
          'access-token': userData?.headers['access-token'],
          'client': userData?.headers?.client,
          'uid': userData?.headers?.uid
        }
        try {
          const params = {
            "q": searchInput ? searchInput : '',
            "filters": filtersValue
          };
          const res = await apiCall('POST', apiEndPoints.SEARCH_QUERY + '?page=' + `${page}`, params, header);
          if (res.status == 200) {
            setIsLoading(false);
            setLoadingNextPage(res?.data?.pagination?.has_next_page);
            const dataArr:any = [...filterData, ...res?.data?.data];
            setfilterData(dataArr);
            if (res?.data?.pagination?.has_next_page) {
              setPage(page + 1);
            }
            setLoading(false);
          }
        } catch (error: any) {
          setIsLoading(false);
          // showCustomAlertMessage('Error', error.errors[0], 'danger');
        }
      } catch (error: any) {
        setIsLoading(false);
        // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    }
  }

  function handleFilterIndex(index: any, item: any) {
    setCurrentFilterItem(item);
    setCurrentFilterIndex(index);
  };

  function handleLoadMore() {
    if (loadingNextPage) {
      handleRecentPopularSearch(searchInput,page)
    } else {
      setPage(1)
    };
  }

  const dataArr = sections.filter((value: any) => value?.title === currentFilterItem);
  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      {showSearch === 1 &&
        <SearchingHats
          searchInput={searchInput}
          filterTabs={filterTabs}
          handleFilterTabs={handleFilterTabs}
          handleInputSearchKey={handleInputSearchKey}
          recentData={recentData}
          handleBack={handleBack}
          handleClearValue={handleClearValue}
          handleFilterModal={handleFilterModal}
          handleRecentData={handleRecentData}
          sections={sections}
          peopleFilterData={peopleFilterData}
          filterData={filterData}
          handlefilterData={handlefilterData}
          handlePeopleFilterData={handlePeopleFilterData}
          handleRemoveFilterItem={handleRemoveFilterItem}
          filteredData={filteredData}
          handleSearchKey={handleSearchKey}
          isLoading={isLoading}
          popularList={popularList}
          loading={loading}
          handleLoadMore={handleLoadMore}
          handlePopularList={handlePopularList}
        />
      }
      {showSearch === 0 &&
        <SearchScreenView
          suggestedForYou={suggestedForYou}
          hatTypes={hatTypes}
          handleSuggestedForYou={handleSuggestedForYou}
          handleHatTypes={handleHatTypes}
          recentViewed={recentViewed}
          handleRecentViewed={handleRecentViewed}
          handleSearchBar={handleSearchBar}
          handleSeeAll={handleSeeAll}
          recentViewedLabel={recentViewedLabel}
          isLoading={isLoading}
          cartItemCount={cartItemCount}
          handleCart={handleCart}
          suggestedForYouLabel={suggestedForYouLabel}
          hatTypesLabel={hatTypesLabel}
        />
      }
      <Modal
        isVisible={filterModal}
        style={{ margin: 0 }}
        onBackdropPress={() => setFilterModal(false)}
      >
        <View style={{ justifyContent: 'flex-end', height: '100%', backgroundColor: colors.primaryThemeGradient }}>
          <View style={styles.deletModalMainContainer}>
            <View style={styles.firstModalContainer}>
              <View style={{ flex: 1 }}>
                <TouchableOpacity onPress={() => setFilterModal(false)}>
                  <Image style={{ width: verticalScale(25), height: verticalScale(25) }} source={BACK_ICON} />
                </TouchableOpacity>
              </View>
              <View style={{ flex: 4, alignItems: 'center', justifyContent: 'center' }}>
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
                    <View style={{ paddingHorizontal: 20, width: '56%' }}>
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
export default SearchScreen;
