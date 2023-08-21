import React, { useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import HomeView from "./components/home";
import { colors } from "../../../theme/colors";
import styles from "./components/styles";
import { HAT_IMAGE, HAT2_IMAGE, UN_LIKE_IMAGE, HAT5_IMAGE, HAT1_IMAGE, RIGHT_ARROW, HAT3_IMAGE, HAT4_IMAGE, HAT6_IMAGE, OTHER_HATS1, OTHER_HATS3, OTHER_HATS2 } from "../../../theme/constantImages";
import { verticalScale } from "../../../utils/scale";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

const Home = () => {
  const [mostPopular, setMostPopular] = useState([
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
  const [yourLikes, setYourLikes] = useState([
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
  const [lookingForData, setLookingForData] = useState([
    {
      id: 0,
      image: HAT6_IMAGE,
      title: 'New',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Used',
    },
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Vintage',
    },
    {
      id: 3,
      image: HAT1_IMAGE,
      title: 'Dead Stock',
    },
  ]);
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

  useEffect(() => {
    handleList();
  }, []);

  async function handleList() {
    // const header = {
    //   'Content-Type': 'application/json',
    //   'token': 'eyJhbGciOiJIUzUxMiJ9.eyJpZCI6MjI5LCJleHAiOjE2OTA0Mzk3NTAsInRva2VuX3R5cGUiOiJsb2dpbiJ9.PDFI6Rde88dsKJ2CDHXBQ1TeF0FzdysD1uJoqWTf58alTmX9-HTF6ZGjtHWYyCJO5iylRducLpSJZfaejlkMBQ'
    // }
    // // const header: {
    // //   'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
    // //   'Content-Type': 'application/json', // Set the appropriate content type
    // //   // Add any other headers as needed
    // // },
    // apiCall('GET', apiEndPoints.BroadcastList,null,header).then((res) =>{
    //   console.log(" res:", res)
    // }).catch((error) => {
    //   console.log(" error:", error)
    // })
  }

  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    // Simulate loading delay
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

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
            <Image style={styles.mainHatImageStyle} source={item.image} />
            <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
          </View>
          <Text style={styles.contentMainTitle}>{item.title}</Text>
          <Text style={styles.hatPriceStyle} >{item.price}</Text>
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
          <Image style={styles.mainHatImageStyle} source={item.image} />
          <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
        </View>
        <Text style={styles.contentMainTitle}>{item.title}</Text>
        <Text style={styles.hatPriceStyle}>{item.price}</Text>
      </TouchableOpacity>
    )
  }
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
        <Image style={styles.hatImageLookingFor} source={item.image} />
        <Image style={styles.rightArrowStyle} source={RIGHT_ARROW} />
        <View style={styles.mainContainerLookingOffer}>
          <Text style={styles.offerMainBoldHeading}>{item.title}</Text>
          <Text style={styles.offerUpToText}>sheets containing Lorem Ipsum passages, and more recently</Text>
        </View>
      </TouchableOpacity>
    )
  }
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
        isSearching={isSearching}
      />
    </View>
  );
};
export default Home;
