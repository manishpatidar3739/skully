import React, { useContext, useEffect, useState } from "react";
import { FlatList, Image, ImageBackground, Text, TouchableOpacity, View } from "react-native";
import { BACK_ICON, CHECKED_BOX, LIKE_IMAGE, LINE_IMAGE, UN_CHECKED_BOX, UN_LIKE_IMAGE } from "../../../theme/constantImages";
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
import ReviewListing from "././component/reviewlisting";
import ImageLoader from "../../../components/ImageLoader/imageloader";
import moment from "moment";
import StarRating from "../../../components/RatingComponent/Rating";

const ReviewListingView = (props: any) => {
  const data = props?.route?.params;
  const isFocused = useIsFocused();
  const navigation: any = useNavigation();
  const [isGridView, setIsGridView] = useState(false);
  const [filterModal, setFilterModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [renderdata, setRenderdata] = useState([]);
  const { userData }: any = useContext(UserContext);
  const [sections, setSections] = useState<any>([]);

  useEffect(() => {
   handleList()
  }, [userData, isFocused])

  async function handleList() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.CREATE_REVIEW + '?user_id=' + `${data?.data?.id}`, null, header);
        if (res.status == 200) {
          setIsLoading(false)
          setRenderdata(res.data.data)
        }
      } catch (error: any) {
        setIsLoading(false)
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }


  function handleDetail(item: any) {
    if (isUploadedByCurrentUser(item, userData)) {
      navigation.navigate("ListPreviewUpdate", { data: item, navType: 'Listings' })
    } else {
      navigation.push("ContentDetail", { data: item })
    }
  };

  
  function handleGoToCart() {
    navigation.navigate("CartScreen")
  };

  function handleOtherUserProfile(item:any,index:any) {
    const contentData = item;
    contentData.id = item?.attributes?.rate_by_id;
    navigation.navigate("OtherUserProfile", { data: contentData })
  };

  function handleListData({ item, index }: any) {
    return (
      <>
      <TouchableOpacity onPress={() => handleOtherUserProfile(item,index)} >
        <View style={styles.reviewsItemContainer}>
          <View style={styles.reviewProfile}>
        <ImageLoader mainImageStyle={[styles.profileStyle,{borderRadius:20}]} source={{ uri: item?.attributes?.user_profile_picture_url }} />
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

  function handleFilterModal() {
    setFilterModal(true);
  };

  return (
    <View style={{ flex: 1 }}>
      <ReviewListing
        isGridView={isGridView}
        data={data}
        isLoading={isLoading}
        handleListGridView={handleListGridView}
        handleIsListGridView={handleIsListGridView}
        handleListData={handleListData}
        handleFilterModal={handleFilterModal}
        renderdata={renderdata}
      />
    </View>
  );
};
export default ReviewListingView;
