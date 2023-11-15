import React, { useContext, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import HomeView from "./components/home";
import styles from "./components/styles";
import { UN_LIKE_IMAGE, RIGHT_ARROW, OTHER_HATS1, OTHER_HATS3, OTHER_HATS2, LIKE_IMAGE, HAT_TYPES_OVERLAY, NO_IMAGE_SELECTED, NO_IMAGE_PROFILE } from "../../../theme/constantImages";
import { verticalScale } from "../../../utils/scale";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall, isUploadedByCurrentUser } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { BASEURL } from "../../../services/config";
import { Platform } from "react-native";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import ImageLoader from "../../../components/ImageLoader/imageloader";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "../../../contexts/Auth";

const Home = () => {
  const { userData, setProductData, setIsGuest }: any = useContext(UserContext);
  const navigation: any = useNavigation();
  const isFocused = useIsFocused();
  const [mostPopular, setMostPopular] = useState([]);
  const [yourLikes, setYourLikes] = useState([]);
  const [lookingForData, setLookingForData] = useState([]);
  const [otherOption, setOtherOption] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [hatWeeks, setHatWeeks] = useState([]);
  const [cartItemCount, setCartItemCount] = useState(0);
  const [lookingForYouLabel, setLookingForYouLabel] = useState('');
  const [otherOptionLabel, setOtherOptionLabel] = useState('');
  const [yourLikesLabel, setYourLikesLabel] = useState('');
  const [mostPopularLabel, setMostPopularLabel] = useState('');
  const { authData } = useAuth();

  useEffect(() => {
    handleList()
    handleLookingForData()
  }, [userData, isFocused]);
  console.log("🚀 ~ file: index.tsx:41 ~ Home ~ userData:", userData)

  async function handleList() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.HOME_LIST, null, header);
        if (res.status == 200) {
          setIsLoading(false);
          setHatWeeks(res?.data?.data?.hats_of_the_week);
          setMostPopular(res?.data?.data?.most_liked_hats);
          setYourLikes(res?.data?.data?.my_liked_hats);
          setOtherOption(res?.data?.data?.other_options);
          setCartItemCount(res?.data?.data?.my_cart_items_count);
          setProductData(res?.data?.data?.my_cart_items_count)
          setMostPopularLabel(res?.data?.metadata?.section_names?.home_page_most_popular_hats);
          setOtherOptionLabel(res?.data?.metadata?.section_names?.home_page_suggested_other_option)
          setYourLikesLabel(res?.data?.metadata?.section_names?.home_page_your_likes);
        }
      } catch (error: any) {
        // console.log("🚀 ~ file: index.tsx:64 ~ handleList ~ error:", error)
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      console.log("🚀 ~ file: index.tsx:70 ~ handleList ~ error:", error)
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  async function handleLookingForData() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.LOOKING_FOR_DATA, null, header);
        if (res.status == 200) {
          setIsLoading(false);
          setLookingForData(res?.data?.data);
          setLookingForYouLabel(res?.data?.metadata?.section_names?.home_page_waylf)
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

  const handlePopularFvrt = (index: any, id: any, isLiked: any) => {
    if (authData) {
      let data: any = [...mostPopular];
      data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
      let arr = data.filter((item: any) => item.attributes.is_liked == true);
      setYourLikes(arr);
      setMostPopular(data);
      handleLikeDislike(id, isLiked)
    } else {
      // setIsGuest(true)
      navigation.navigate("Guest")
    }
  };

  const handleLikedFvrt = (index: any, id: any, isLiked: any) => {
    if (authData) {
      let data: any = [...yourLikes];
      let mostpopulardata: any = [...mostPopular];
      if (isLiked) {
        data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
        mostpopulardata[index]["attributes"]['is_liked'] = !mostpopulardata[index]["attributes"]['is_liked']
      } else {
        const filterArr = mostpopulardata.filter((item: any) => {
          // if (item.attributes.likes_count == 1) {
          //   return item.id !== id
          // } else 
          if (item.id == id) {
            let arr = item;
            arr.attributes.is_liked = false
            return { ...arr }
          } else {
            return item
          }
        })
        setMostPopular(filterArr);
        !isLiked && data.splice(index, 1)

      }
      setYourLikes(data);
      setMostPopular(mostpopulardata);
      handleLikeDislike(id, isLiked)
    } else {
      // setIsGuest(true)
      navigation.navigate("Guest")
    }
  };

  function handleDetail(item: any) {
    if (isUploadedByCurrentUser(item, userData)) {
      navigation.navigate("ListPreviewUpdate", { data: item, navType: 'Listings' })
    } else {
      navigation.push("ContentDetail", { data: item })
    }
  };

  const handleMostPopularHats = ({ item, index }: any) => {
    return (
      <TouchableOpacity onPress={() => handleDetail(item)} style={[styles.listContain]}>
        <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
        {isUploadedByCurrentUser(item, userData) ? null :
          item?.attributes?.is_liked ?
            <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handlePopularFvrt(index, item.id, false)}>
              <Image resizeMode="contain" style={styles.likeIconStyle} source={LIKE_IMAGE} />
            </TouchableOpacity> :
            <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handlePopularFvrt(index, item.id, true)}>
              <Image resizeMode="contain" style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
            </TouchableOpacity>}
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(90) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  function handleYourLikes({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleDetail(item)} style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
          {item?.attributes?.is_liked ? <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleLikedFvrt(index, item.id, false)}>
            <Image resizeMode="contain" style={styles.likeIconStyle} source={LIKE_IMAGE} />
          </TouchableOpacity> :
            <TouchableOpacity style={styles.touchlikeIconStyle} onPress={() => handleLikedFvrt(index, item.id, true)}>
              <Image resizeMode="contain" style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
            </TouchableOpacity>}
        </View>
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(90) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle}>{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  function handleWhatAreYouLooking(item: any, title: any) {
    navigation.navigate("SeeAllScreen", { data: item, title: title, isFilter: true })
  }
  function handleLookingForItem({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleWhatAreYouLooking(item, item?.name)} style={styles.lookinForNewMainContain}>
        <ImageLoader mainImageStyle={styles.hatImageLookingFor} source={{ uri: item?.picture_url }} />
        <Image style={styles.rightArrowStyle} source={RIGHT_ARROW} />
        <View style={styles.mainContainerLookingOffer}>
          <Image style={styles.hatImageLookingFor} source={HAT_TYPES_OVERLAY} />
          <View style={styles.descrptnView}>
            <Text style={styles.offerMainBoldHeading}>{item?.name}</Text>
            <Text numberOfLines={2} style={styles.offerUpToText}>{item?.description}</Text>
          </View>
        </View>
      </TouchableOpacity>
    )
  };

  function handleOtherOption({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleWhatAreYouLooking(item, item?.attributes?.name)} style={styles.brandItemView}>
        <View style={styles.imageMainContain}>
          <ImageLoader mainImageStyle={styles.otherOptionImage} source={item?.attributes?.picture_url ? { uri: item?.attributes?.picture_url } : NO_IMAGE_SELECTED} />
        </View>
        <View style={{ top: verticalScale(10) }}>
          <Text style={styles.otherOptionText} >{item?.attributes?.name}</Text>
        </View>
      </TouchableOpacity>
    )
  };
  function handleSearch() {
    // setIsSearching(!isSearching)
    navigation.navigate("Search")
  };

  function handleCart() {
    if (authData) {
      navigation.navigate("CartScreen")
    } else {
      // setIsGuest(true)
      navigation.navigate("Guest")
    }
  };

  function handleSeeAll(data: any, title: any) {
    navigation.navigate("SeeAllScreen", { data: data, title: title })
  };

  return (
    <View style={{ flex: 1 }}>
      <HomeView
        handleMostPopularHats={handleMostPopularHats}
        handleYourLikes={handleYourLikes}
        cartItemCount={cartItemCount}
        handleLookingForItem={handleLookingForItem}
        handleOtherOption={handleOtherOption}
        mostPopular={mostPopular}
        yourLikes={yourLikes}
        mostPopularLabel={mostPopularLabel}
        yourLikesLabel={yourLikesLabel}
        lookingForData={lookingForData}
        otherOption={otherOption}
        handleSearch={handleSearch}
        otherOptionLabel={otherOptionLabel}
        hatWeeks={hatWeeks}
        isSearching={isSearching}
        lookingForYouLabel={lookingForYouLabel}
        handleSeeAll={handleSeeAll}
        isLoading={isLoading}
        handleDetail={handleDetail}
        handleCart={handleCart}
      />
    </View>
  );
};
export default React.memo(Home);

