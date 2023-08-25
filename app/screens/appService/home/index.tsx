import React, { useContext, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import HomeView from "./components/home";
import styles from "./components/styles";
import { HAT_IMAGE, HAT2_IMAGE, UN_LIKE_IMAGE, HAT5_IMAGE, HAT1_IMAGE, RIGHT_ARROW, HAT3_IMAGE, HAT4_IMAGE, HAT6_IMAGE, OTHER_HATS1, OTHER_HATS3, OTHER_HATS2 } from "../../../theme/constantImages";
import { verticalScale } from "../../../utils/scale";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import { useNavigation } from "@react-navigation/native";
import { BASEURL } from "../../../services/config";
import LinearGradient from "react-native-linear-gradient";

const Home = () => {
  const { userData }: any = useContext(UserContext);
  const navigation: any = useNavigation();
  const [mostPopular, setMostPopular] = useState([]);
  const [yourLikes, setYourLikes] = useState([]);
  const [lookingForData, setLookingForData] = useState([]);
  const [otherOption, setOtherOption] = useState([
    {
      id: 0,
      image: OTHER_HATS1,
      title: 'Brand',
    },
    {
      id: 1,
      image: OTHER_HATS2,
      title: 'Team',
    },
    {
      id: 2,
      image: OTHER_HATS3,
      title: 'Sport',
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [hatWeeks, setHatWeeks] = useState([]);

  useEffect(() => {
    handleList()
  }, [userData]);

  async function handleList() {
    setIsLoading(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData.headers['access-token'],
        'client': userData.headers.client,
        'uid': userData.headers.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.HOME_LIST, null, header);
        if (res.status == 200) {
          setIsLoading(false);
          setHatWeeks(res?.data?.data?.hats_of_the_week);
          setMostPopular(res?.data?.data?.most_liked_hats);
          setYourLikes(res?.data?.data?.my_liked_hats);
          setLookingForData(res?.data?.data?.what_are_you_looking_for);
        }
        setIsLoading(false);
      } catch (error: any) {
        setIsLoading(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      console.log("🚀 ~ file: index.tsx:162 ~ handleList ~ error:", error)
      // setIsLoading(false);
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }


  function handleMostPopularHats({ item, index }: any) {
    return (
      isLoading ?
        <SkeletonPlaceholder borderRadius={4}>
          <TouchableOpacity style={styles.listContain}>
            <View style={styles.imageMainContain}>
              <Image style={styles.mainHatImageStyle} source={item.image} />
              <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
            </View>
          </TouchableOpacity>
        </SkeletonPlaceholder>
        :
        <TouchableOpacity style={styles.listContain}>
          <View style={styles.imageMainContain}>
            <Image style={styles.mainHatImageStyle} source={{ uri: BASEURL + item?.attributes?.picture_url }} />
            <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
          </View>
          <Text numberOfLines={1} style={styles.contentMainTitle}>{item?.attributes?.title}</Text>
          <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
        </TouchableOpacity>
    )
  };

  function handleYourLikes({ item, index }: any) {
    return (
      isLoading ?
        <SkeletonPlaceholder borderRadius={4}>
          <TouchableOpacity style={styles.listContain}>
            <View style={styles.imageMainContain}>
              <Image style={styles.mainHatImageStyle} source={item.image} />
              <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
            </View>
          </TouchableOpacity>
        </SkeletonPlaceholder>
        :
        <TouchableOpacity style={styles.listContain}>
          <View style={styles.imageMainContain}>
            <Image style={styles.mainHatImageStyle} source={{ uri: BASEURL + item?.attributes?.picture_url }} />
            <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
          </View>
          <Text numberOfLines={1} style={styles.contentMainTitle}>{item?.attributes?.title}</Text>
          <Text style={styles.hatPriceStyle}>{item?.attributes?.price}</Text>
        </TouchableOpacity>
    )
  };
  function handleLookingForItem({ item, index }: any) {
    return (
      isLoading ?
        <SkeletonPlaceholder borderRadius={4}>
          <TouchableOpacity style={styles.lookinForNewMainContain}>
            <Image style={styles.hatImageLookingFor} source={item.image} />
            <Image style={styles.rightArrowStyle} source={RIGHT_ARROW} />
            <View style={styles.mainContainerLookingOffer}>
              <Text style={styles.offerMainBoldHeading}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        </SkeletonPlaceholder>
        :
       
        <TouchableOpacity style={styles.lookinForNewMainContain}>
        <Image style={styles.hatImageLookingFor} source={{ uri: BASEURL + item?.attributes?.picture_url }} />
          <Image style={styles.rightArrowStyle} source={RIGHT_ARROW} />
          <View style={styles.mainContainerLookingOffer}>
            <Text style={styles.offerMainBoldHeading}>{item?.attributes?.title}</Text>
            <Text style={styles.offerUpToText}>{item?.attributes?.description}</Text>
          </View>
        </TouchableOpacity>
  )
  };
  function handleOtherOption({ item, index }: any) {
    return (
      isLoading ?
        <SkeletonPlaceholder borderRadius={4}>
          <TouchableOpacity style={styles.brandItemView}>
            <View style={styles.imageMainContain}>
              <Image style={styles.otherOptionImage} source={item.image} />
            </View>
            <View style={{ top: verticalScale(10) }}>
              <Text style={styles.otherOptionText} >{item.title}</Text>
            </View>
          </TouchableOpacity>
        </SkeletonPlaceholder>
        :
        <TouchableOpacity style={styles.brandItemView}>
          <View style={styles.imageMainContain}>
            <Image style={styles.otherOptionImage} source={item.image} />
          </View>
          <View style={{ top: verticalScale(10) }}>
            <Text style={styles.otherOptionText} >{item.title}</Text>
          </View>
        </TouchableOpacity>
    )
  }
  function handleSearch() {
    setIsSearching(!isSearching)
  }
  function handleSeeAll(data: any, title: any) {
    navigation.navigate("SeeAllScreen", { data: data, title: title })
  }
  return (
    <View style={{ flex: 1 }}>
      <HomeView
        handleMostPopularHats={handleMostPopularHats}
        handleYourLikes={handleYourLikes}
        handleLookingForItem={handleLookingForItem}
        handleOtherOption={handleOtherOption}
        mostPopular={mostPopular}
        yourLikes={yourLikes}
        lookingForData={lookingForData}
        otherOption={otherOption}
        handleSearch={handleSearch}
        hatWeeks={hatWeeks}
        isSearching={isSearching}
        handleSeeAll={handleSeeAll}
        isLoading={isLoading}
      />
    </View>
  );
};
export default Home;
