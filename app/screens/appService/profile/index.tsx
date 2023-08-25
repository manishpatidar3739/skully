import React, { useContext, useState } from "react";
import { Image, Text, View } from "react-native";
import ProfileView from "./components/Profile";
import styles from "./components/styles";
import { HAT1_IMAGE, HAT2_IMAGE, HAT3_IMAGE, HAT4_IMAGE, HAT5_IMAGE, HAT6_IMAGE, HAT_IMAGE, LINE_IMAGE, UN_LIKE_IMAGE, USER_ICON, USER_ICON_TAB_BAR } from "../../../theme/constantImages";
import StarRating from "../../../components/RatingComponent/Rating";
import { verticalScale } from "../../../utils/scale";
import { fonts } from "../../../theme/Fonts";
import { useNavigation } from "@react-navigation/native";
import { UserContext } from "../../../utils/UserContext";

const Profile = () => {
  const navigation: any = useNavigation();
  const [selectedTab, setSelectedTab] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const { userData }: any = useContext(UserContext);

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

  const longText = "Exploring the realms of 📚knowledge & 🎨creativity, one adventure at a time. From delving into the pages of ancient history to coding the"; // Your long text here
  const maxLength = 95;
  const displayedContent = isExpanded ? longText : longText.slice(0, maxLength);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };


  async function handleLogout(params: any) {
    navigation.navigate("Settings");
  };
  async function handleNotification(params: any) {
    navigation.navigate("NotificationList");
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
        <Text numberOfLines={1} style={styles.contentMainTitle}>{item.title}</Text>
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
        <Text numberOfLines={1} style={styles.contentMainTitle}>{item.title}</Text>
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
        <Text numberOfLines={1} style={styles.contentMainTitle}>{item.title}</Text>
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
  function handleFollowFollowing(params: any) {
    navigation.navigate("FollowFollowing", { data: params })
  };
  function handleSeeAll(data:any,title:any) {
    navigation.navigate("SeeAllScreen",{data: data, title: title })
   }
  return (
    <View style={{ flex: 1 }}>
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
        handleNotification={handleNotification}
        maxLength={maxLength}
        longText={longText}
        displayedContent={displayedContent}
        toggleExpand={toggleExpand}
        isExpanded={isExpanded}
        userData={userData}
        handleFollowFollowing={handleFollowFollowing}
        handleSeeAll={handleSeeAll}
      />
    </View>
  );
};
export default Profile;
