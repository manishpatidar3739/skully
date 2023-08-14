import React, { useState, useEffect, useContext } from "react";
import { Image, StatusBar, Text, View } from "react-native";
import ProfileView from "./components/Profile";
import { useAuth } from "../../../contexts/Auth";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { colors } from "../../../theme/colors";
import styles from "./components/styles";
import { HAT1_IMAGE, HAT2_IMAGE, HAT3_IMAGE, HAT4_IMAGE, HAT5_IMAGE, HAT6_IMAGE, HAT_IMAGE, LINE_IMAGE, UN_LIKE_IMAGE, USER_ICON, USER_ICON_TAB_BAR } from "../../../theme/constantImages";
import StarRating from "../../../components/RatingComponent/Rating";
import { verticalScale } from "../../../utils/scale";
import { fonts } from "../../../theme/Fonts";
import { useNavigation } from "@react-navigation/native";

const Profile = (props: any) => {
  const navigation:any = useNavigation();
  const { userData, setUserData, productData, setProductData }: any = useContext(UserContext);
  const [selectedTab, setSelectedTab] = useState(1);
  const [likesData, setLikesData] = useState([
    {
      id: 0,
      image: HAT_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 240',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 3,
      image: HAT1_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 4,
      image: HAT5_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
  ]);
  const [yourPurchase, setYourPurchase] = useState([
    {
      id: 0,
      image: HAT6_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 240',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 3,
      image: HAT1_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 4,
      image: HAT5_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
  ]);

  const [suggestedList, setSuggestedList] = useState([
    {
      id: 0,
      image: HAT_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 240',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 3,
      image: HAT1_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 4,
      image: HAT5_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
  ]);

  const auth = useAuth();
  async function handleLogout(params: any) {
    // auth.signOut()
    // await setUserData([]);
    // await setProductData([]);
    // await AsyncStorage.removeItem('userData');
    // await AsyncStorage.removeItem('userToken');
    // showCustomAlertMessage('Success !!', 'Logout successfully', 'success')
    navigation.navigate("Settings");
  };

  function handleSelectTab(params: number) {
    setSelectedTab(params);
  };

  function handleLikesData({ item, index }: any) {
    return (
      <View style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <Image style={styles.mainHatImageStyle} source={item.image} />
          <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
        </View>
        <Text style={styles.contentMainTitle}>{item.title}</Text>
        <Text style={styles.hatPriceStyle} >{item.price}</Text>
      </View>
    )
  };

  function handleYourPurchase({ item, index }: any) {
    return (
      <View style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <Image style={styles.mainHatImageStyle} source={item.image} />
          <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
        </View>
        <Text style={styles.contentMainTitle}>{item.title}</Text>
        <Text style={styles.hatPriceStyle}>{item.price}</Text>
      </View>
    )
  };
  function handleSuggestedList({ item, index }: any) {
    return (
      <View style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <Image style={styles.mainHatImageStyle} source={item.image} />
          <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
        </View>
        <Text style={styles.contentMainTitle}>{item.title}</Text>
        <Text style={styles.hatPriceStyle} >{item.price}</Text>
      </View>
    )
  }
  function handleReviewList({ item, index }: any) {
    return (
      <>
        <View style={styles.reviewsItemContainer}>
          <View style={styles.reviewProfile}>
            <Image resizeMode={'contain'} style={styles.profileStyle} source={USER_ICON} />
          </View>
          <View style={styles.ratingReviewsContain}>
            <View style={styles.starRatingView}>
              <StarRating starStyle={{ width: verticalScale(16), height: verticalScale(16) }} totalStars={5} selectedStars={3} onRate={(e: any) => { }} />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.userNameReviewTextStyle}>by, <Text style={{ fontFamily: fonts.medium }}>Rahul Rajput</Text></Text>
                <Text style={styles.dateTextStyle}>12 May 2023</Text>
              </View>
            </View>
          </View>
        </View>
        <Text style={styles.reviewDescription}>
          Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
        </Text>
        <Image style={[styles.borderStyles, { marginTop: 20 }]} source={LINE_IMAGE} />
      </>
    )
  }
  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      <ProfileView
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
      />
    </View>
  );
};
export default Profile;
