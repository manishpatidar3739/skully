import React, { useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import FollowingfollowlistView from "./components/followingfollowlist";
import styles from "./components/styles";
import { LINE_IMAGE, USER_ICON } from "../../../theme/constantImages";
import strings from "../../../components/locales";
import Button from "../../../components/Button";
import { verticalScale } from "../../../utils/scale";
import { colors } from "../../../theme/colors";
import { fonts } from "../../../theme/Fonts";
import { useNavigation } from "@react-navigation/native";

const Followingfollowlist = (props: any) => {
  const navigation: any = useNavigation();

  const [selectedTab, setSelectedTab] = useState(props?.route?.params?.data);
  const [followersList, setFollowersList] = useState([
    {
      name: 'Mohit Soni'
    },
    {
      name: 'Rahul Soni'
    },
    {
      name: 'Yash'
    },
    {
      name: 'Virat'
    },
  ]);
  const [followingList, setFollowingList] = useState([
    {
      name: 'Mohit Soni',
      username: 'Mohit233',
      isFollowing: false,
    },
    {
      name: 'Rohit Soni',
      username: 'Rohit33',
      isFollowing: true,
    },
    {
      name: 'Yash',
      username: 'Rohit02',
      isFollowing: false,
    },
    {
      name: 'Virat',
      username: 'Rohit02',
      isFollowing: false,
    },
    {
      name: 'Mohit Soni',
      username: 'Mohit233',
      isFollowing: false,
    },
    {
      name: 'Rohit Soni',
      username: 'Rohit33',
      isFollowing: true,
    },
    {
      name: 'Yash',
      username: 'Rohit02',
      isFollowing: false,
    },
    {
      name: 'Virat',
      username: 'Rohit02',
      isFollowing: false,
    },
    {
      name: 'Mohit Soni',
      username: 'Mohit233',
      isFollowing: false,
    },
    {
      name: 'Rohit Soni',
      username: 'Rohit33',
      isFollowing: true,
    },
    {
      name: 'Yash',
      username: 'Rohit02',
      isFollowing: false,
    },
    {
      name: 'Virat',
      username: 'Rohit02',
      isFollowing: false,
    },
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

  function handleSearch() {
    setIsSearching(!isSearching)
  }

  function handleSelectTab(params: number) {
    setSelectedTab(params);
  };

  function handleUser() {
    navigation.navigate("OtherUserProfile")
  }
  function handleFollowersList({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleUser()}>
        <View style={styles.followerItemContainer}>
          <View style={styles.firstContainer}>
            <View style={styles.imageContainer}>
              <Image resizeMode="contain" style={styles.userImageStyle} source={USER_ICON} />
              <View style={styles.userDetailContain}>
                <Text style={styles.userNameText}>{item.name}</Text>
                <Text style={styles.followTextStyle}>{strings.followLabel}</Text>
              </View>
            </View>
          </View>
          <View style={{ flex: 1.8 }}>
            <Button
              buttonText={strings.removeLabel}
              style={{ paddingVertical: verticalScale(10),height:verticalScale(38)  }}
              buttonType={'tertiary'}
              buttonLabelStyle={{ fontSize: verticalScale(13) }}
            />
          </View>
        </View>
        <Image style={styles.borderStyles} source={LINE_IMAGE} />
      </TouchableOpacity>
    )
  };
  function handleFollowingList({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleUser()}>
        <View style={styles.followerItemContainer}>
          <View style={styles.firstContainer}>
            <View style={styles.imageContainer}>
              <Image resizeMode="contain" style={styles.userImageStyle} source={USER_ICON} />
              <View style={styles.userDetailContain}>
                <Text style={styles.userNameText}>{item.username}</Text>
                <Text style={[styles.nameTextStyle]}>{item.name}</Text>
              </View>
            </View>
          </View>
          <View style={{ flex: 1.8 }}>
            {item.isFollowing ?
              <Button
                buttonText={strings.followingLabel}
                style={{ paddingVertical: verticalScale(10),height:verticalScale(38) }}
                buttonLabelStyle={{ fontSize: verticalScale(13) }}
                buttonType={'tertiary'}
              /> :
              <Button
                buttonText={strings.followLabel}
                buttonLabelStyle={{ color: colors.commonWhiteColor, fontFamily: fonts.heavy,fontSize: verticalScale(13)  }}
                style={{ paddingVertical: verticalScale(10), backgroundColor: colors.blackCommonColor,height:verticalScale(38) }}
                buttonType={'tertiary'}
              />
            }

          </View>
        </View>
        <Image style={styles.borderStyles} source={LINE_IMAGE} />
      </TouchableOpacity>
    )
  };

  return (
    <View style={{ flex: 1 }}>
      <FollowingfollowlistView
        selectedTab={selectedTab}
        handleSearch={handleSearch}
        isSearching={isSearching}
        handleSelectTab={handleSelectTab}
        handleFollowersList={handleFollowersList}
        followersList={followersList}
        handleFollowingList={handleFollowingList}
        followingList={followingList}
      />
    </View>
  );
};
export default Followingfollowlist;
