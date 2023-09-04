import React, { useContext, useState } from "react";
import { Image, Text, View } from "react-native";
import OtherUserProfileView from "./components/otheruserprofile";
import styles from "./components/styles";
import { BACK_ICON, CLOSE_ICON, HAT1_IMAGE, HAT2_IMAGE, HAT3_IMAGE, HAT4_IMAGE, HAT5_IMAGE, HAT6_IMAGE, HAT_IMAGE, LINE_IMAGE, REPORT_ICON, SHARE_ICON_OTHER_USER, UN_FOLLOW_ICON, UN_LIKE_IMAGE, USER_ICON, USER_ICON_TAB_BAR } from "../../../theme/constantImages";
import StarRating from "../../../components/RatingComponent/Rating";
import { verticalScale } from "../../../utils/scale";
import { fonts } from "../../../theme/Fonts";
import { useNavigation } from "@react-navigation/native";
import { UserContext } from "../../../utils/UserContext";
import { TouchableOpacity } from "react-native";
import strings from "../../../components/locales";
import Button from "../../../components/Button";
import { colors } from "../../../theme/colors";
import Modal from "react-native-modal";

const OtherUserProfile = () => {
  const navigation: any = useNavigation();
  const [selectedTab, setSelectedTab] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const [userOptionModal, setUserOptionModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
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
  const [activeListing, setactiveListing] = useState([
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

  const [soldHat, setsoldHat] = useState([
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
  async function handleMenuIcon(params: any) {
    setUserOptionModal(true)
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

  function handleactiveListing({ item, index }: any) {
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
  function handlesoldHat({ item, index }: any) {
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
  function handleSeeAll(data: any, title: any) {
    navigation.navigate("SeeAllScreen", { data: data, title: title })
  };

  function handleShareUser() {
    setShowShareModal(true)
  }
  return (
    <View style={{ flex: 1 }}>
      <OtherUserProfileView
        handleLogout={handleLogout}
        handleSelectTab={handleSelectTab}
        selectedTab={selectedTab}
        likesData={likesData}
        handleLikesData={handleLikesData}
        activeListing={activeListing}
        handleactiveListing={handleactiveListing}
        soldHat={soldHat}
        handlesoldHat={handlesoldHat}
        handleReviewList={handleReviewList}
        handleMenuIcon={handleMenuIcon}
        maxLength={maxLength}
        longText={longText}
        displayedContent={displayedContent}
        toggleExpand={toggleExpand}
        isExpanded={isExpanded}
        userData={userData}
        handleFollowFollowing={handleFollowFollowing}
        handleSeeAll={handleSeeAll}
      />

      <Modal
        isVisible={userOptionModal}
        onBackdropPress={() => setUserOptionModal(false)}
        style={{ margin: 0, justifyContent: 'flex-end' }}
      >
        <View style={styles.userOptionModalContainer}>
          <View style={styles.modalSecondContainer}>
            <TouchableOpacity onPress={() => handleShareUser()} style={styles.optionContainer}>
              <Image resizeMode="contain" style={styles.menuoptionIcon} source={SHARE_ICON_OTHER_USER} />
              <Text style={styles.menuItemText}>{strings.shareUserLabel}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionContainer}>
              <Image resizeMode="contain" style={styles.menuoptionIcon} source={REPORT_ICON} />
              <Text style={styles.menuItemText}>{strings.reportUserLabel}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionContainer}>
              <Image resizeMode="contain" style={styles.menuoptionIcon} source={UN_FOLLOW_ICON} />
              <Text style={styles.menuItemText}>{strings.unfollowText}</Text>
            </TouchableOpacity>
          </View>
        </View>


        <Modal
          isVisible={showShareModal}
          onBackdropPress={() => setShowShareModal(false)}
          style={{ margin: 0, justifyContent: 'flex-end' }}
        >
          <View style={[styles.userOptionModalContainer, { height: '45%', backgroundColor: colors.commonWhiteColor }]}>
            <View style={styles.firstModalContainer}>
              <View style={{ flex: 2.2,justifyContent:'center',alignItems:'flex-start'}}>
                <Image resizeMode="contain" style={{ width: verticalScale(24), height: verticalScale(24) }} source={BACK_ICON} />
              </View>
              <View style={{ flex: 3.8,alignItems:'flex-start' }}>
                <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(16),color:colors.blackCommonColor }}>{strings.shareUserLabel}</Text>
              </View>
            </View>
            <View style={styles.modalSecondContainer}>

            </View>
          </View>
        </Modal>


      </Modal>


    </View>
  );
};
export default OtherUserProfile;
