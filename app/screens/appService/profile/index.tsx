import React, { useContext, useEffect, useState } from "react";
import { Image, Text, View } from "react-native";
import ProfileView from "./components/profile";
import styles from "./components/styles";
import { LIKE_IMAGE, LINE_IMAGE, UN_LIKE_IMAGE, USER_ICON } from "../../../theme/constantImages";
import StarRating from "../../../components/RatingComponent/Rating";
import { verticalScale } from "../../../utils/scale";
import { fonts } from "../../../theme/Fonts";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { UserContext } from "../../../utils/UserContext";
import { TouchableOpacity } from "react-native";
import { BASEURL } from "../../../services/config";
import { apiCall } from "../../../utils/httpClient";
import apiEndPoints from "../../../utils/apiEndPoints";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ImageLoader from "../../../components/ImageLoader/imageloader";
import moment from "moment";
import { useAuth } from "../../../contexts/Auth";

const Profile = () => {
  const navigation: any = useNavigation();
  const [selectedTab, setSelectedTab] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const { userData, setUserData, isGuest, setIsGuest }: any = useContext(UserContext);
  const isFocused = useIsFocused();
  const [isLoading, setIsLoading] = useState(true);
  const [likesData, setLikesData] = useState([]);
  const [yourPurchase, setYourPurchase] = useState([]);
  const [suggestedList, setSuggestedList] = useState([]);
  const [reviewListing, setReviewListing] = useState([]);
  const [activeListing, setActiveListing] = useState([]);
  const [followerCount, setUserFollowerCount] = useState(0);
  const [followingCount, setUserFollowingCount] = useState(0);
  const [suggestedForYouLabel, setSuggestedForYouLabel] = useState('');
  const [purchasedHatsLabel, setPurchasedHatsLabel] = useState('');
  const [activeLisitngLabel, setActiveLisitngLabel] = useState('');
  const [isNotificationDot, setIsNotificationDot] = useState(false);
  const longText = userData?.data?.data?.attributes?.bio;
  const maxLength = 95;
  const displayedContent = isExpanded ? longText : longText ? longText.slice(0, maxLength) : '';
  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  useEffect(() => {
    handleNotificationCount();
  }, [isFocused]);

  async function handleNotificationCount() {
    // setIsLoading(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.SEND_NOTIFICATION, null, header);
        if (res.status == 200) {
          const iscount = res.data.data.filter((val: any) => val.attributes.read == false)
          setIsNotificationDot(iscount.length > 0 ? true : false)
        }
      } catch (error: any) {
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }


  async function handleLogout(params: any) {
    navigation.navigate("Settings");
  };
  async function handleNotification(params: any) {
    navigation.navigate("NotificationList");
  };

  function handleSelectTab(params: number) {
    handleList();
    setSelectedTab(params);
  };

  const handleLikedFvrt = (index: any, id: any, isLiked: any) => {
    let data: any = [...likesData];
    data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
    !isLiked && data.splice(index, 1)
    setLikesData(data);
    handleLikeDislike(id, isLiked)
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
        setIsLoading(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleLikesData({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleDetail(item)} style={styles.listContain}>
        <ImageLoader mainImageStyle={styles.mainLikesHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
        {item?.attributes?.is_liked ? <TouchableOpacity onPress={() => handleLikedFvrt(index, item.id, false)} style={styles.touchlikeIconStyle} >
          <Image resizeMode="contain" style={styles.likeIconStyle} source={LIKE_IMAGE} />
        </TouchableOpacity> :
          <TouchableOpacity onPress={() => handleLikedFvrt(index, item.id, true)} style={styles.touchlikeIconStyle}>
            <Image resizeMode="contain" style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
          </TouchableOpacity>}
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  function handleYourPurchase({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleDetail(item)} style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
          {item?.attributes?.is_liked ? <TouchableOpacity onPress={() => handleYourPurchaseFvrt(index, item.id, false)} style={styles.touchlikeIconStyle} >
            <Image resizeMode="contain" style={styles.likeIconStyle} source={LIKE_IMAGE} />
          </TouchableOpacity> :
            <TouchableOpacity onPress={() => handleYourPurchaseFvrt(index, item.id, true)} style={styles.touchlikeIconStyle}>
              <Image resizeMode="contain" style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
            </TouchableOpacity>}
        </View>
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle}>{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  function handleSuggestedFvrt(index: any, id: any, isLiked: any) {
    let data: any = [...suggestedList];
    data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
    if (isLiked) {
      let suggest: any = [...yourPurchase];
      let arr = suggest.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = true
          return { ...arr }
        } else {
          return item
        }
      });
      setYourPurchase(arr);
      let publish: any = [...activeListing];
      let publisharr = publish.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = true
          return { ...arr }
        } else {
          return item
        }
      });
      setActiveListing(publisharr);
    } else {
      let suggest: any = [...yourPurchase];
      let arr = suggest.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = false
          return { ...arr }
        } else {
          return item
        }
      });
      setYourPurchase(arr);
      let publish: any = [...activeListing];
      let publisharr = publish.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = false
          return { ...arr }
        } else {
          return item
        }
      });
      setActiveListing(publisharr);
    }
    setSuggestedList(data);
    handleLikeDislike(id, isLiked)
  };

  function handleYourPurchaseFvrt(index: any, id: any, isLiked: any) {
    let data: any = [...yourPurchase];
    data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
    if (isLiked) {
      let suggest: any = [...suggestedList];
      let arr = suggest.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = true
          return { ...arr }
        } else {
          return item
        }
      });
      setSuggestedList(arr);
      let publish: any = [...activeListing];
      let publisharr = publish.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = true
          return { ...arr }
        } else {
          return item
        }
      });
      setActiveListing(publisharr);
    } else {
      let suggest: any = [...suggestedList];
      let arr = suggest.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = false
          return { ...arr }
        } else {
          return item
        }
      });
      setSuggestedList(arr);
      let publish: any = [...activeListing];
      let publisharr = publish.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = false
          return { ...arr }
        } else {
          return item
        }
      });
      setActiveListing(publisharr);
    }
    setYourPurchase(data);
    handleLikeDislike(id, isLiked)

  };

  function handleDetail(item: any) {
    navigation.push("ContentDetail", { data: item })
  };

  function handleSuggestedList({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleDetail(item)} style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
          {item?.attributes?.is_liked ? <TouchableOpacity onPress={() => handleSuggestedFvrt(index, item.id, false)} style={styles.touchlikeIconStyle} >
            <Image resizeMode="contain" style={styles.likeIconStyle} source={LIKE_IMAGE} />
          </TouchableOpacity> :
            <TouchableOpacity onPress={() => handleSuggestedFvrt(index, item.id, true)} style={styles.touchlikeIconStyle}>
              <Image resizeMode="contain" style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
            </TouchableOpacity>}
        </View>
        <Text numberOfLines={1} style={styles.contentMainTitle}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  }

  function handleOtherUserProfile(item: any, index: any) {
    setSelectedTab(1);
    const contentData = item;
    contentData.id = item?.attributes?.rate_by_id;
    navigation.navigate("OtherUserProfile", { data: contentData })
  };

  function handleReviewList({ item, index }: any) {
    return (
      <>
        <TouchableOpacity onPress={() => handleOtherUserProfile(item, index)}>
          <View style={styles.reviewsItemContainer}>
            <View style={styles.reviewProfile}>
              <ImageLoader mainImageStyle={[styles.profileStyle, { borderRadius: 20 }]} source={{ uri: item?.attributes?.user_profile_picture_url }} />
            </View>
            <View style={styles.ratingReviewsContain}>
              <View style={styles.starRatingView}>
                <StarRating disable={true} starStyle={{ width: verticalScale(16), height: verticalScale(16) }} totalStars={5} selectedStars={item?.attributes?.rating} onRate={(e: any) => { }} />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingRight: 5 }}>
                  <Text style={styles.userNameReviewTextStyle}>by, <Text style={{ fontFamily: fonts.medium }}>{item?.attributes?.rate_by}</Text></Text>
                  <Text style={styles.dateTextStyle}>{moment(item?.attributes?.created_at).format('D MMMM YYYY')}</Text>
                </View>
              </View>
            </View>
          </View>
          <Text numberOfLines={3} style={styles.reviewDescription}>
            {item?.attributes?.feedback}
          </Text>
        </TouchableOpacity>
        <Image style={[styles.borderStyles, { marginTop: 20 }]} source={LINE_IMAGE} />
      </>
    )
  }


  function handleFollowFollowing(params: any) {
    navigation.navigate("FollowFollowing", { data: userData?.data?.data, navType: params })
  };
  function handleSeeAll(data: any, title: any,status:any) {
    navigation.navigate("SeeAllScreen", { data: data, title: title, notFilteredIcon: true, status: status })
  };

  const { authData } = useAuth();
  console.log("🚀 ~ Profile ~ authData:", authData)

  useEffect(() => {
    handleList();
  }, [isFocused, authData]);

  async function handleList() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers.client,
        'uid': userData?.headers.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.PROFILE_DATA, null, header);
        if (res.status == 200) {
          setYourPurchase(res?.data?.data?.attributes?.purchased_hats);
          // setActiveListing(res?.data?.data?.attributes?.my_following_users_active_listing);
          setSuggestedList(res?.data?.data?.attributes?.suggested_for_you)
          setLikesData(res?.data?.data?.attributes?.liked_hats)
          setUserFollowerCount(res?.data?.data?.attributes?.followers_count);
          setUserFollowingCount(res?.data?.data?.attributes?.following_count);
          setIsLoading(false);
          handleReviewListData(res?.data?.data?.id)
          await AsyncStorage.setItem('userData', JSON.stringify(res));
          await setUserData(res);
          setActiveLisitngLabel(res?.data?.metadata?.section_names?.other_user_profile_page_active_listing)
          setSuggestedForYouLabel(res?.data?.metadata?.section_names?.current_user_profile_page_suggested_for_you)
          setPurchasedHatsLabel(res?.data?.metadata?.section_names?.current_user_profile_page_your_purchase)
        }
      } catch (error: any) {
        console.log("🚀 ~ handleList ~ error:", error)
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      console.log("🚀 ~ handleList ~ error:", error)
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };
  function handleReviewNavigation() {
    navigation.navigate("ReviewListing", { data: userData?.data?.data })
  };

  async function handleReviewListData(ID: any) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.CREATE_REVIEW + '?user_id=' + `${ID}`, null, header);
        if (res.status == 200) {
          setReviewListing(res.data.data)
        }
      } catch (error: any) {
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };
  function handleActiveFvrt(index: any, id: any, isLiked: any) {
    let data: any = [...activeListing];
    data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
    if (isLiked) {
      let suggest: any = [...suggestedList];
      let arr = suggest.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = true
          return { ...arr }
        } else {
          return item
        }
      });
      setSuggestedList(arr);
      let publish: any = [...yourPurchase];
      let publisharr = publish.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = true
          return { ...arr }
        } else {
          return item
        }
      });
      setYourPurchase(publisharr);
    } else {
      let suggest: any = [...suggestedList];
      let arr = suggest.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = false
          return { ...arr }
        } else {
          return item
        }
      });
      setSuggestedList(arr);
      let publish: any = [...yourPurchase];
      let publisharr = publish.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = false
          return { ...arr }
        } else {
          return item
        }
      });
      setYourPurchase(publisharr);
    }
    setActiveListing(data);
    handleLikeDislike(id, isLiked)
  };

    function handleactiveListing({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleDetail(item)} style={[styles.listContain]}>
        <View style={styles.imageMainContain}>
          <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
          {item?.attributes?.is_liked ? <TouchableOpacity onPress={() => handleActiveFvrt(index, item.id, false)} style={styles.touchlikeIconStyle} >
            <Image resizeMode="contain" style={styles.likeIconStyle} source={LIKE_IMAGE} />
          </TouchableOpacity> :
            <TouchableOpacity onPress={() => handleActiveFvrt(index, item.id, true)} style={styles.touchlikeIconStyle}>
              <Image resizeMode="contain" style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
            </TouchableOpacity>}
        </View>
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle}>{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  return (
    <View style={{ flex: 1 }}>
      <ProfileView
        handleReviewNavigation={handleReviewNavigation}
        activeListing={activeListing}
        handleactiveListing={handleactiveListing}
        handleLogout={handleLogout}
        handleSelectTab={handleSelectTab}
        selectedTab={selectedTab}
        likesData={likesData}
        handleLikesData={handleLikesData}
        yourPurchase={yourPurchase}
        handleYourPurchase={handleYourPurchase}
        suggestedList={suggestedList}
        handleSuggestedList={handleSuggestedList}
        handleReviewList={handleReviewList}
        handleNotification={handleNotification}
        isNotificationDot={isNotificationDot}
        purchasedHatsLabel={purchasedHatsLabel}
        activeLisitngLabel={activeLisitngLabel}
        maxLength={maxLength}
        longText={longText}
        displayedContent={displayedContent}
        toggleExpand={toggleExpand}
        isExpanded={isExpanded}
        userData={userData}
        isLoading={isLoading}
        reviewListing={reviewListing}
        handleFollowFollowing={handleFollowFollowing}
        handleSeeAll={handleSeeAll}
        followingCount={followingCount}
        followerCount={followerCount}
        suggestedForYouLabel={suggestedForYouLabel}
      />
    </View>
  );
};
export default Profile;
