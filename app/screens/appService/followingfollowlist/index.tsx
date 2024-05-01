import React, { useContext, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import FollowingfollowlistView from "./components/followingfollowlist";
import styles from "./components/styles";
import { LINE_IMAGE, USER_ICON } from "../../../theme/constantImages";
import strings from "../../../components/locales";
import Button from "../../../components/Button";
import { verticalScale } from "../../../utils/scale";
import { colors } from "../../../theme/colors";
import { fonts } from "../../../theme/Fonts";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { BASEURL } from "../../../services/config";
import ImageLoader from "../../../components/ImageLoader/imageloader";

const Followingfollowlist = (props: any) => {
  const navigation: any = useNavigation();
  const isFocused: any = useIsFocused();
  const [selectedTab, setSelectedTab] = useState(props?.route?.params?.navType);
  const [selectedUserData, setSelectedUserData] = useState(props?.route?.params?.data?.attributes)
  const [followersList, setFollowersList] = useState<any>([]);
  const [followingList, setFollowingList] = useState<any>([]);
  const { userData }: any = useContext(UserContext);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (props?.route?.params?.data?.id == userData?.data?.data?.id) {
      currentUserFollowingFollow();
    } else {
      userFollowingFollow();
    }
  }, [isFocused]);

  async function userFollowingFollow() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const followers_list = await apiCall('GET', apiEndPoints.FOLLOWING_FOLLOWERS_USER + `${props?.route?.params?.data?.id}` + '/followers', null, header);
        if (followers_list.status == 200) {
          setIsLoading(false);
          setFollowersList(followers_list.data.data)
        }
        const following_list = await apiCall('GET', apiEndPoints.FOLLOWING_FOLLOWERS_USER + `${props?.route?.params?.data?.id}` + '/followings', null, header);
        if (following_list.status == 200) {
          setIsLoading(false);
          setFollowingList(following_list.data.data)
        }
      } catch (error: any) {
        setIsLoading(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }
  async function currentUserFollowingFollow() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const followers_list = await apiCall('GET', apiEndPoints.FOLLOWERS_CURRENT_USER, null, header);
        if (followers_list.status == 200) {
          setIsLoading(false);
          setFollowersList(followers_list.data.data)
        }
        const following_list = await apiCall('GET', apiEndPoints.FOLLOWING_CURRENT_USER, null, header);
        if (following_list.status == 200) {
          setIsLoading(false);
          setFollowingList(following_list.data.data)
        }
      } catch (error: any) {
        setIsLoading(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

  function handleSearch() {
    setIsSearching(!isSearching)
  }

  function handleSelectTab(params: number) {
    setSelectedTab(params);
  };

  function handleFollowerUser(item: any) {
    if (item.id == userData?.data?.data?.id) {
      navigation.navigate("Profile", { data: item })
    } else {
      navigation.navigate("OtherUserProfile", { data: item })
    }
  };

  function handleFollowingUser(item: any) {
    if (item.id == userData?.data?.data?.id) {
      navigation.navigate("Profile", { data: item })
    } else {
      navigation.navigate("OtherUserProfile", { data: item })
    }
  }

  function handleFollowersList({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleFollowerUser(item)}>
        <View style={styles.followerItemContainer}>
          <View style={styles.firstContainer}>
            <View style={styles.imageContainer}>
              <ImageLoader mainImageStyle={styles.userImageStyle} source={{ uri: item?.attributes?.profile_picture_url }} />
              <View style={styles.userDetailContain}>
                <Text style={styles.userNameText}>{item?.attributes?.name}</Text>
                {props?.route?.params?.data?.id == userData?.data?.data?.id &&
                  (!item?.attributes?.is_followed_by_me && <TouchableOpacity onPress={() => handleFollowingFollowApi(item?.attributes?.is_followed_by_me, item)}>
                    <Text style={styles.followTextStyle}>{strings.followLabel}</Text>
                  </TouchableOpacity>)}
              </View>
            </View>
          </View>
          <View style={{ flex: 1.8 }}>
            {props?.route?.params?.data?.id == userData?.data?.data?.id && (<Button
              buttonText={strings.removeLabel}
              style={{ paddingVertical: verticalScale(10), height: verticalScale(38) }}
              buttonType={'tertiary'}
              buttonLabelStyle={{ fontSize: verticalScale(10) }}
              onPress={() => handleFollowingFollowApi(item?.attributes?.is_followed_by_me, item)}
            />)}
          </View>
        </View>
        <Image style={styles.borderStyles} source={LINE_IMAGE} />
      </TouchableOpacity>
    )
  };

  async function handleFollowingFollowApi(isFollowing: boolean, item: any) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        if (isFollowing) {
          await apiCall('PUT', apiEndPoints.UN_FOLLOW + `${item.id}`, null, header);
          currentUserFollowingFollow();
        } else {
          await apiCall('POST', apiEndPoints.FOLLOW_API + `${item.id}`, null, header);
          currentUserFollowingFollow();
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

  function followingConfirmation(is_followed_by_me: any, item: any) {
    handleFollowingFollowApi(is_followed_by_me, item)
  };

  function handleFollowingList({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleFollowingUser(item)}>
        <View style={styles.followerItemContainer}>
          <View style={styles.firstContainer}>
            <View style={styles.imageContainer}>
              <ImageLoader mainImageStyle={styles.userImageStyle} source={{ uri: item?.attributes?.profile_picture_url }} />
              <View style={styles.userDetailContain}>
                <Text style={styles.userNameText}>{item?.attributes?.username}</Text>
                <Text style={[styles.nameTextStyle]}>{item?.attributes?.name}</Text>
              </View>
            </View>
          </View>
          <View style={{ flex: 1.8 }}>
            {props?.route?.params?.data?.id == userData?.data?.data?.id && (item?.attributes?.is_followed_by_me ?
              <Button
                buttonText={strings.followingLabel}
                style={{ paddingVertical: verticalScale(10), height: verticalScale(38), width: '100%' }}
                buttonLabelStyle={{ fontSize: verticalScale(10) }}
                buttonType={'tertiary'}
                onPress={() => followingConfirmation(item?.attributes?.is_followed_by_me, item)}
              /> :
              <Button
                buttonText={strings.followLabel}
                buttonLabelStyle={{ color: colors.commonWhiteColor, fontFamily: fonts.heavy, fontSize: verticalScale(10) }}
                style={{ paddingVertical: verticalScale(10), backgroundColor: colors.blackCommonColor, height: verticalScale(38), width: '100%' }}
                buttonType={'tertiary'}
                onPress={() => handleFollowingFollowApi(item?.attributes?.is_followed_by_me, item)}
              />)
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
        isLoading={isLoading}
        selectedUserData={selectedUserData}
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
