import React, { useContext, useEffect, useState } from "react";
import { Image, Keyboard, KeyboardAvoidingView, Platform, Text, TouchableWithoutFeedback, View } from "react-native";
import OtherUserProfileView from "./components/otheruserprofile";
import styles from "./components/styles";
import { BACK_ICON, CLOSE_ICON, EMAIL_ICON_OTHER_USER, HAT_IMAGE, LIKE_IMAGE, LINE_IMAGE, MESSAGE_ICON_OTHER_USER, RATING_USER_ICON, REPORT_ICON, SELLER_INFO, SELLER_POLCIY_ICON, SHARE_ICON_OTHER_USER, SHARE_SELECT_ICON, UN_FOLLOW_ICON, UN_LIKE_IMAGE, USER_ICON, USER_ICON_TAB_BAR } from "../../../theme/constantImages";
import StarRating from "../../../components/RatingComponent/Rating";
import { verticalScale } from "../../../utils/scale";
import { fonts } from "../../../theme/Fonts";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { UserContext } from "../../../utils/UserContext";
import { TouchableOpacity } from "react-native";
import strings from "../../../components/locales";
import Button from "../../../components/Button";
import { colors } from "../../../theme/colors";
import Modal from "react-native-modal";
import apiEndPoints from "../../../utils/apiEndPoints";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { apiCall } from "../../../utils/httpClient";
import { BASEURL } from "../../../services/config";
import RNTextInput from "../../../components/Input/RNTextInput";
import ImageLoader from "../../../components/ImageLoader/imageloader";
import { setAdjustPan, setAdjustResize } from 'rn-android-keyboard-adjust';
import moment from "moment";

const OtherUserProfile = (props: any) => {
  const params = props?.route?.params;
  const [sellerInfoModal, setSellerInfoModal] = useState(false);
  const navigation: any = useNavigation();
  const [selectedTab, setSelectedTab] = useState(1);
  const [otherUserProfile, setOtherUserProfile] = useState<any>('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [userOptionModal, setUserOptionModal] = useState(false);
  const [isFollowing, setIsFollowing] = useState<any>();
  const [showShareModal, setShowShareModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showReviewRatingModal, setShowReviewRatingModal] = useState(false);
  const { userData }: any = useContext(UserContext);
  const [activeListing, setActiveListing] = useState([]);
  const [reviewListing, setReviewListing] = useState([]);
  const [publishedHat, setPublishedHat] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [soldHat, setSoldHat] = useState([]);

  const [activeLisitngLabel, setActiveLisitngLabel] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [ratingStar, setRatingStar] = useState(0);
  const [publishedHatsLabel, setPublishedHatsLabel] = useState('');
  const [soldHatsLabel, setSoldHatsLabel] = useState('');
  const [reportUserText, setReportUserText] = useState('');

  const longText = otherUserProfile?.attributes?.bio ? otherUserProfile?.attributes?.bio : '';
  const maxLength = 95;
  const displayedContent = isExpanded ? longText : longText.slice(0, maxLength);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };
  const isFocused = useIsFocused();
  const ID = params?.navigation_type == 'fromContentDetail' ? params?.data?.attributes?.uploaded_by?.id : params?.data?.id;

  useEffect(() => {
    handleOtherUserData()
  }, [isFocused,params]);

  async function handleOtherUserData() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.OTHER_USER_PROFILE + ID, null, header);
        if (res.status == 200) {
          setIsLoading(false);
          setIsFollowing(res?.data?.data?.attributes.is_followed_by_me)
          setOtherUserProfile(res?.data?.data)
          setActiveListing(res?.data?.data?.attributes?.active_listing)
          setPublishedHat(res?.data?.data?.attributes?.published_hats)
          setSoldHat(res?.data?.data?.attributes?.sold_hats)

          setActiveLisitngLabel(res?.data?.metadata?.section_names?.other_user_profile_page_active_listing)
          setPublishedHatsLabel(res?.data?.metadata?.section_names?.other_user_profile_page_published_hats)
          setSoldHatsLabel(res?.data?.metadata?.section_names?.other_user_profile_page_sold_hats)
          handleReviewListData(res?.data?.data?.id)
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }


  async function handleLogout(params: any) {
    navigation.navigate("Settings");
  };
  async function handleMenuIcon(params: any) {
    setUserOptionModal(true)
  };

  function handleSelectTab(params: number) {
    setSelectedTab(params);
  };


  function handleSoldFvrt(index: any, id: any, isLiked: any) {
    let data: any = [...soldHat];
    data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
    if (isLiked) {
      let suggest: any = [...activeListing];
      let arr = suggest.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = true
          return { ...arr }
        } else {
          return item
        }
      });
      setActiveListing(arr);
      let publish: any = [...publishedHat];
      let publisharr = publish.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = true
          return { ...arr }
        } else {
          return item
        }
      });
      setActiveListing(arr);
      setPublishedHat(publisharr);
    } else {
      let suggest: any = [...activeListing];
      let arr = suggest.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = false
          return { ...arr }
        } else {
          return item
        }
      });
      setActiveListing(arr);
      let publish: any = [...publishedHat];
      let publisharr = publish.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = false
          return { ...arr }
        } else {
          return item
        }
      });
      setActiveListing(arr);
      setPublishedHat(publisharr);
    }
    setSoldHat(data);
    handleLikeDislike(id, isLiked)

  };


  function handleActiveFvrt(index: any, id: any, isLiked: any) {
    let data: any = [...activeListing];
    data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
    if (isLiked) {
      let suggest: any = [...soldHat];
      let arr = suggest.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = true
          return { ...arr }
        } else {
          return item
        }
      });
      setSoldHat(arr);
      let publish: any = [...publishedHat];
      let publisharr = publish.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = true
          return { ...arr }
        } else {
          return item
        }
      });
      setPublishedHat(publisharr);
    } else {
      let suggest: any = [...soldHat];
      let arr = suggest.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = false
          return { ...arr }
        } else {
          return item
        }
      });
      setSoldHat(arr);
      let publish: any = [...publishedHat];
      let publisharr = publish.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = false
          return { ...arr }
        } else {
          return item
        }
      });
      setPublishedHat(publisharr);
    }
    setActiveListing(data);
    handleLikeDislike(id, isLiked)
  };

  function handlePublishedFvrt(index: any, id: any, isLiked: any) {
    let data: any = [...publishedHat];
    data[index]["attributes"]['is_liked'] = !data[index]["attributes"]['is_liked']
    if (isLiked) {
      let suggest: any = [...soldHat];
      let arr = suggest.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = true
          return { ...arr }
        } else {
          return item
        }
      });
      let active: any = [...activeListing];
      let ativearr = active.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = true
          return { ...arr }
        } else {
          return item
        }
      });
      setActiveListing(ativearr);
      setSoldHat(arr);
    } else {
      let suggest: any = [...soldHat];
      let arr = suggest.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = false
          return { ...arr }
        } else {
          return item
        }
      });
      let active: any = [...activeListing];
      let ativearr = active.filter((item: any) => {
        if (item.id == id) {
          let arr = item;
          arr.attributes.is_liked = false
          return { ...arr }
        } else {
          return item
        }
      });
      setActiveListing(ativearr);
      setSoldHat(arr);
    }
    setPublishedHat(data);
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
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleDetail(item: any) {
    navigation.push("ContentDetail", { data: item })
  }


  function handleMesssage() {
    navigation.navigate("UserChatScreen", { data: otherUserProfile })
  }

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
  function handlePublishedHat({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleDetail(item)} style={[styles.listContain]}>
        <View style={styles.imageMainContain}>
          <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
          {item?.attributes?.is_liked ? <TouchableOpacity onPress={() => handlePublishedFvrt(index, item.id, false)} style={styles.touchlikeIconStyle} >
            <Image resizeMode="contain" style={styles.likeIconStyle} source={LIKE_IMAGE} />
          </TouchableOpacity> :
            <TouchableOpacity onPress={() => handlePublishedFvrt(index, item.id, true)} style={styles.touchlikeIconStyle}>
              <Image resizeMode="contain" style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
            </TouchableOpacity>}
        </View>
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle}>{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  function handlesoldHat({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleDetail(item)} style={[styles.listContain]}>
        <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
        {item?.attributes?.is_liked ? <TouchableOpacity onPress={() => handleSoldFvrt(index, item.id, false)} style={styles.touchlikeIconStyle} >
          <Image resizeMode="contain" style={styles.likeIconStyle} source={LIKE_IMAGE} />
        </TouchableOpacity> :
          <TouchableOpacity onPress={() => handleSoldFvrt(index, item.id, true)} style={styles.touchlikeIconStyle}>
            <Image resizeMode="contain" style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
          </TouchableOpacity>}
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  }

  async function handleReviewListingData(item: any, index: any) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.OTHER_USER_PROFILE + item?.attributes?.rate_by_id, null, header);
        if (res.status == 200) {
          setSelectedTab(1);
          setIsLoading(false);
          setIsFollowing(res?.data?.data?.attributes.is_followed_by_me)
          setOtherUserProfile(res?.data?.data)
          setActiveListing(res?.data?.data?.attributes?.active_listing)
          setPublishedHat(res?.data?.data?.attributes?.published_hats)
          setSoldHat(res?.data?.data?.attributes?.sold_hats)

          setActiveLisitngLabel(res?.data?.metadata?.section_names?.other_user_profile_page_active_listing)
          setPublishedHatsLabel(res?.data?.metadata?.section_names?.other_user_profile_page_published_hats)
          setSoldHatsLabel(res?.data?.metadata?.section_names?.other_user_profile_page_sold_hats)
          handleReviewListData(res?.data?.data?.id)
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleReviewList({ item, index }: any) {
    return (
      <>
        <TouchableOpacity onPress={() => handleReviewListingData(item, index)}>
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
    navigation.navigate("FollowFollowing", { data: otherUserProfile, navType: params })
  };

  function handleSeeAll(data: any, title: any,status:any) {
    navigation.push("SeeAllScreen", { data: data, title: title, notFilteredIcon: true, otheruserID:ID,status:status })
  };

  function handleReviewNavigation() {
    setSelectedTab(1);
    navigation.navigate("ReviewListing", { data: otherUserProfile })
  };

  function handleShareUser() {
    setShowShareModal(true)
  }
  function handleReport() {
    setUserOptionModal(false);
    setShowShareModal(false);
    setTimeout(() => {
      setShowReportModal(true)
    }, 500);
  }

  function handleFollowUnfollow() {
    setIsFollowing(!isFollowing)
    handleFollowingFollowApi(isFollowing);
  };


  async function handleFollowingFollowApi(isFollowing: boolean) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        if (isFollowing) {
          await apiCall('PUT', apiEndPoints.UN_FOLLOW + `${ID}`, null, header);
          handleOtherUserData()
        } else {
          await apiCall('POST', apiEndPoints.FOLLOW_API + `${ID}`, null, header);
          handleOtherUserData()
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };
  function handleSellerPolicy() {
    // setUserOptionModal(false);
    setSellerInfoModal(true)
    // navigation.navigate("SellerPolicy")
  };

  function handleReview() {
    setShowReviewRatingModal(true);
  }
  useEffect(() => {
    setAdjustResize();
    return () => {
      setAdjustPan();
    };
  }, [])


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
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }
  async function handleReviewSent() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      const data = {
        "rating": ratingStar,
        "feedback": reviewComment,
        "rate_to_id": otherUserProfile?.id
      }
      try {
        const res = await apiCall('POST', apiEndPoints.CREATE_REVIEW, data, header);
        if (res.data.success === true) {
          setShowReviewRatingModal(false);
          setRatingStar(0)
          setReviewComment('')
          setUserOptionModal(false)
          handleReviewListData(otherUserProfile?.id);
          showCustomAlertMessage('Success', 'Review and rating successfully sent', 'success', '', 'top', '', 2500, { height: 110 })
        } else {
          showCustomAlertMessage('Error', res?.data.errors[0], 'danger');
          setIsLoading(false)
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

  function handleWriteReview() {
    setShowReviewRatingModal(true);
  }
  function handleReportUserComment(e: any) {
    setReportUserText(e);
  };

  async function handleSubmitReportUser() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      const data = {
        "report_user": { 
          "description": reportUserText,
          "report_of_id": otherUserProfile?.id
         }
      }
      try {
        const res = await apiCall('POST', apiEndPoints.REPORT_USER, data, header);
        if (res?.data?.success === true) {
          setShowReportModal(false)
          showCustomAlertMessage('Success', 'Report successfully sent', 'success', '', 'top', '', 2500, { height: 110 })
        } else {
          showCustomAlertMessage('Error', res?.data.errors[0], 'danger');
          setIsLoading(false)
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <OtherUserProfileView
        handleLogout={handleLogout}
        handleSelectTab={handleSelectTab}
        selectedTab={selectedTab}
        activeListing={activeListing}
        handleactiveListing={handleactiveListing}
        handlePublishedHat={handlePublishedHat}
        soldHat={soldHat}
        handlesoldHat={handlesoldHat}
        handleReviewList={handleReviewList}
        handleMenuIcon={handleMenuIcon}
        maxLength={maxLength}
        longText={longText}
        publishedHat={publishedHat}
        displayedContent={displayedContent}
        toggleExpand={toggleExpand}
        isExpanded={isExpanded}
        userData={userData}
        handleFollowFollowing={handleFollowFollowing}
        isFollowing={isFollowing}
        handleFollowUnfollow={handleFollowUnfollow}
        handleSeeAll={handleSeeAll}
        otherUserProfile={otherUserProfile}
        activeLisitngLabel={activeLisitngLabel}
        handleMesssage={handleMesssage}
        isLoading={isLoading}
        soldHatsLabel={soldHatsLabel}
        publishedHatsLabel={publishedHatsLabel}
        reviewListing={reviewListing}
        handleWriteReview={handleWriteReview}
        handleReviewNavigation={handleReviewNavigation}
      />

      <Modal
        isVisible={userOptionModal}
        onBackdropPress={() => setUserOptionModal(false)}
        style={{ margin: 0, justifyContent: 'flex-end' }}
      >
        <View style={[styles.userOptionModalContainer, { paddingHorizontal: verticalScale(20) }]}>
          <View style={styles.modalSecondContainer}>
            <TouchableOpacity onPress={() => handleSellerPolicy()} style={styles.optionContainer}>
              <Image resizeMode="contain" style={[styles.menuoptionIcon, { tintColor: colors.blackCommonColor }]} source={SELLER_POLCIY_ICON} />
              <Text style={styles.menuItemText}>{strings.sellerPolicyLabel}</Text>
            </TouchableOpacity>
            {/* <TouchableOpacity onPress={() => handleReview()} style={styles.optionContainer}>
              <Image resizeMode="contain" style={[styles.menuoptionIcon, { tintColor: colors.blackCommonColor }]} source={RATING_USER_ICON} />
              <Text style={styles.menuItemText}>{strings.reviewratinglabel}</Text>
            </TouchableOpacity> */}
            {/* <TouchableOpacity onPress={() => handleShareUser()} style={styles.optionContainer}>
              <Image resizeMode="contain" style={styles.menuoptionIcon} source={SHARE_ICON_OTHER_USER} />
              <Text style={styles.menuItemText}>{strings.shareUserLabel}</Text>
            </TouchableOpacity> */}
            <TouchableOpacity onPress={() => handleReport()} style={styles.optionContainer}>
              <Image resizeMode="contain" style={styles.menuoptionIcon} source={REPORT_ICON} />
              <Text style={styles.menuItemText}>{strings.reportUserLabel}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleFollowUnfollow()} style={styles.optionContainer}>
              <Image resizeMode="contain" style={styles.menuoptionIcon} source={UN_FOLLOW_ICON} />
              <Text style={styles.menuItemText}>{isFollowing ? strings.unfollowText : strings.followLabel}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Modal
          isVisible={showShareModal}
          onBackdropPress={() => setShowShareModal(false)}
          style={{ margin: 0, justifyContent: 'flex-end' }}
        >
          <View style={[styles.userOptionModalContainer, { height: '55%', backgroundColor: colors.commonWhiteColor }]}>
            <View style={styles.firstModalContainer}>
              <TouchableOpacity onPress={() => setShowShareModal(false)} style={styles.mainShareView}>
                <Image resizeMode="contain" style={styles.backIconStyle} source={BACK_ICON} />
              </TouchableOpacity>
              <View style={styles.shareUserViewStyle}>
                <Text style={styles.shareUserModalText}>{strings.shareUserLabel}</Text>
              </View>
            </View>
            <View style={styles.modalSecondContainer}>
              <View style={styles.emailSmsMainContainer}>
                <View style={styles.smsContainer}>
                  <Image resizeMode="contain" style={styles.messageIconStyle} source={MESSAGE_ICON_OTHER_USER} />
                  <Text style={styles.smsTextStyle}>{strings.SMSLabel}</Text>
                </View>
                <View style={styles.smsContainer}>
                  <Image resizeMode="contain" style={styles.messageIconStyle} source={EMAIL_ICON_OTHER_USER} />
                  <Text style={styles.smsTextStyle}>{strings.Email}</Text>
                </View>
              </View>
              <Image style={styles.borderStyles} source={LINE_IMAGE} />
              <View style={{ paddingHorizontal: verticalScale(20) }}>
                <View style={styles.userContentDetailView}>
                  <View style={[styles.smsContainer, { flexDirection: 'row' }]}>
                    <Image style={[styles.messageIconStyle, { borderRadius: verticalScale(30) }]} source={USER_ICON} />
                    <View style={{ paddingLeft: verticalScale(5) }}>
                      <Text style={styles.userNameStyle}>Mohit2355</Text>
                      <Text style={styles.nameTextStyle}>Mohit Soni</Text>
                    </View>
                  </View>
                  <Image style={styles.shareSelectImage} source={SHARE_SELECT_ICON} />
                </View>
                <Image style={styles.borderStyles} source={LINE_IMAGE} />
              </View>
            </View>
          </View>
        </Modal>



        <Modal
          isVisible={sellerInfoModal}
          onBackdropPress={() => setSellerInfoModal(false)}
          style={{ margin: 0, justifyContent: 'flex-end' }}
        >
          <View style={styles.modalContain}>
            <View style={styles.sellerModalMainContainer}>

              <View style={[styles.firstModalContainer, { flex: 0.8 }]}>
                <View style={{ flex: 2.2 }}>
                  <TouchableOpacity onPress={() => setSellerInfoModal(false)}>
                    <Image style={styles.infoImageStyle} source={BACK_ICON} />
                  </TouchableOpacity>
                </View>
                <View style={{ flex: 3.8 }}>
                  <Text style={{ fontFamily: fonts.heavy, color: colors.commonWhiteColor, fontSize: verticalScale(20) }}>{strings.sellerPolicyLabel}</Text>
                </View>
              </View>
              <View style={{ flex: 5.2, paddingHorizontal: verticalScale(20) }}>
                <Text style={[styles.sellerInfoDescription, { textAlign: otherUserProfile?.attributes?.sell_policy ? 'left' : 'center' }]}>
                  {otherUserProfile?.attributes?.sell_policy ? otherUserProfile?.attributes?.sell_policy : "There is no seller policy"}
                </Text>
              </View>
            </View>
          </View>
        </Modal>


      </Modal>




      {showReportModal &&
        <TouchableWithoutFeedback style={{ flex: 1 }} onPress={() => { Keyboard.dismiss() }}>
          <View style={[styles.userOptionModalContainer, { height: '100%', backgroundColor: colors.commonWhiteColor }]}>
            <View style={styles.firstReportModalContainer}>
              <TouchableOpacity onPress={() => setShowReportModal(false)} style={styles.backButtonView}>
                <Image resizeMode="contain" style={styles.backIconStyle} source={BACK_ICON} />
              </TouchableOpacity>
              <View style={styles.reportProblemView}>
                <Text style={styles.reportProblemTextStyle}>{strings.reportProblemLabel}</Text>
              </View>
            </View>
            <View style={styles.modalReportSecondContainer}>
              <RNTextInput
                mainContainerInput={styles.mainInputContainer}
                editable={true}
                style={styles.textInputStyle}
                multiline={true}
                placeholder="What is your reason for the report?"
                keyboardType="default"
                notValidWithFormik={true}
                onChangeText={(e) => handleReportUserComment(e)}
                value={reportUserText}
              />
              <Button
                buttonText={strings.reportUser}
                onPress={() => handleSubmitReportUser()}
                loading={reportUserText ? false : true}
                isButtonDisabled={reportUserText ? false : true}
                style={{ marginTop: verticalScale(20) }}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>

      }

      {showReviewRatingModal &&
        <TouchableWithoutFeedback style={{ flex: 1 }} onPress={() => { Keyboard.dismiss() }}>
          <View style={[styles.userOptionModalContainer, { height: '100%', backgroundColor: colors.commonWhiteColor }]}>
            <View style={{ flex: 1 }}>
              <View style={styles.firstReviewModalContainer}>
                <TouchableOpacity onPress={() => { setShowReviewRatingModal(false), setRatingStar(0), setReviewComment('') }} style={styles.backButtonView}>
                  <Image resizeMode="contain" style={styles.backIconStyle} source={BACK_ICON} />
                </TouchableOpacity>
                <View style={styles.reportProblemView}>
                  <Text style={styles.reportProblemTextStyle}>{strings.writeReviewLabel}</Text>
                </View>
              </View>
              <View style={styles.modalReviewSecondContainer}>
                <View style={{paddingTop:verticalScale(40)}}>
                <StarRating disable={false} starStyle={{ width: verticalScale(35), height: verticalScale(35) }} totalStars={5} selectedStars={0} onRate={(e: any) => { setRatingStar(e) }} />
               </View>
                <RNTextInput
                  mainContainerInput={[styles.mainInputContainer, { marginTop: verticalScale(0) }]}
                  editable={true}
                  style={[styles.textInputStyle, { height: verticalScale(180) }]}
                  multiline={true}
                  placeholder="How was your experience with the seller?"
                  keyboardType="default"
                  textAlignVertical="top"
                  notValidWithFormik={true}
                  onChangeText={(e) => setReviewComment(e)}
                />
                <Button
                  buttonText={"Send"}
                  onPress={handleReviewSent}
                  isButtonDisabled={ratingStar > 0 && reviewComment.length > 0 ? false : true}
                  loading={ratingStar > 0 && reviewComment.length > 0 ? false : true}
                  style={{ marginTop: Platform.OS == 'ios' ? verticalScale(60) : verticalScale(20) }}
                />
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>}

    </View>
  );
};
export default OtherUserProfile;
