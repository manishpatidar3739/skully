import React, { useContext, useEffect, useRef } from "react";
import { Animated, Image, Text, TouchableOpacity, View } from "react-native";
import Header from "../../../../components/Header";
import { CROSS_MODAL_ICON, GUEST_POSTER, NOTIFICATION_ICON, SETTINGS_ICON } from "../../../../theme/constantImages";
import { colors } from "../../../../theme/colors";
import AccountView from "./Account";
import LikesView from "./Likes";
import ReviewView from "./Review";
import styles from "./styles";
import strings from "../../../../components/locales";
import { fonts } from "../../../../theme/Fonts";
import { verticalScale } from "../../../../utils/scale";
import Button from "../../../../components/Button";
import { UserContext } from "../../../../utils/UserContext";
import { useNavigation } from "@react-navigation/core";
import { useAuth } from "../../../../contexts/Auth";

interface ProfileViewInterface {
  handleReviewNavigation: any;
  userData: any;
  isExpanded: any;
  maxLength: any;
  activeLisitngLabel: any;
  longText: any;
  displayedContent: any;
  toggleExpand: any;
  handleFollowFollowing(e: number): void;
  handleNotification: any;
  handleLogout: any;
  activeListing: any;
  handleSelectTab(arg0: number): void;
  selectedTab: number;
  yourPurchase: any;
  handleSeeAll: any;
  handleYourPurchase: any;
  suggestedList: any;
  handleSuggestedList: any;
  reviewListing: any;
  likesData: any;
  handleactiveListing: any;
  isLoading: any;
  handleLikesData: any;
  handleReviewList: any;
  followingCount: any;
  followerCount: any;
  suggestedForYouLabel: any;
  isNotificationDot: any;
  purchasedHatsLabel: any;
}

const ProfileView = (props: ProfileViewInterface) => {
  const navigation: any = useNavigation();
  function handleSignIn() {
    navigation.push("SignIn")
  };
  const translateY = useRef(new Animated.Value(1000)).current;
  useEffect(() => {
    // Animate the view from bottom to top when the component mounts
    Animated.timing(translateY, {
      toValue: 0,
      duration: 500,
      useNativeDriver: false, // Make sure to set useNativeDriver to false for Android
    }).start();
  }, []);
  const { authData } = useAuth();


  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          leftImg={false}
          isLeftHeaderText={true}
          leftHeaderText={'Profile'}
          noMiddleLabel={true}
          RightImage={authData && NOTIFICATION_ICON}
          RightImage2={SETTINGS_ICON}
          isNotification={props.isNotificationDot}
          onPressRightImage={props.handleNotification}
          onPressRightImage2={props.handleLogout}
          leftHeaderContainer={{ flex: 1.5 }}
          rightHeaderContainer={{ flex: 1.5,left: authData ? 0 : 10 }}
          MainHeadStyle={{ flex: 3 }}
        />
      </View>
      <View style={styles.secondContainer}>
        {authData ?
          <>
            <View style={styles.tabContainerStyle}>
              <TouchableOpacity onPress={() => props.handleSelectTab(1)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 1 ? 1 : 0, borderBottomColor: props.selectedTab == 1 ? colors.primaryRedColor : colors.blackCommonColor }]}>
                <Text style={[styles.tabTextStyle, { color: props.selectedTab == 1 ? colors.primaryRedColor : colors.blackCommonColor, fontFamily: props.selectedTab == 1 ? fonts.heavy : fonts.light }]}>{strings.accountLabel}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => props.handleSelectTab(2)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 2 ? 1 : 0, borderBottomColor: props.selectedTab == 2 ? colors.primaryRedColor : colors.blackCommonColor }]}>
                <Text style={[styles.tabTextStyle, { color: props.selectedTab == 2 ? colors.primaryRedColor : colors.blackCommonColor, fontFamily: props.selectedTab == 2 ? fonts.heavy : fonts.light }]}>{strings.likesLabel}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => props.handleSelectTab(3)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 3 ? 1 : 0, borderBottomColor: props.selectedTab == 3 ? colors.primaryRedColor : colors.blackCommonColor }]}>
                <Text style={[styles.tabTextStyle, { color: props.selectedTab == 3 ? colors.primaryRedColor : colors.blackCommonColor, fontFamily: props.selectedTab == 3 ? fonts.heavy : fonts.light }]}>{strings.reviewLabel}</Text>
              </TouchableOpacity>
            </View>
            {props.selectedTab == 1 &&
              <AccountView
                yourPurchase={props.yourPurchase}
                handleYourPurchase={props.handleYourPurchase}
                suggestedList={props.suggestedList}
                handleSuggestedList={props.handleSuggestedList}
                handleFollowFollowing={(e) => props.handleFollowFollowing(e)}
                longText={props.longText}
                handleSeeAll={props.handleSeeAll}
                maxLength={props.maxLength}
                activeLisitngLabel={props.activeLisitngLabel}
                displayedContent={props.displayedContent}
                toggleExpand={props.toggleExpand}
                isExpanded={props.isExpanded}
                userData={props.userData}
                activeListing={props.activeListing}
                handleactiveListing={props.handleactiveListing}
                isLoading={props.isLoading}
                followingCount={props.followingCount}
                followerCount={props.followerCount}
                suggestedForYouLabel={props.suggestedForYouLabel}
                purchasedHatsLabel={props.purchasedHatsLabel}
              />
            }
            {props.selectedTab == 2 &&
              <LikesView
                likesData={props.likesData}
                isLoading={props.isLoading}
                handleLikesData={props.handleLikesData}
              />
            }
            {props.selectedTab == 3 &&
              <ReviewView
                handleReviewNavigation={props.handleReviewNavigation}
                reviewListing={props.reviewListing}
                userData={props.userData}
                handleReviewList={props.handleReviewList}
              />
            }
          </>
          :
          <Animated.View
            style={{
              flex: 1,
              justifyContent: 'flex-end',
              alignItems: 'center',
              backgroundColor: colors.secondaryThemeColor
            }}
          >
            <View style={{ backgroundColor: colors.primaryThemeGradient, padding: 20, width: '100%', height: '100%' }}>
              <View style={{ flex: 3.2, justifyContent: 'center', alignItems: 'center', marginTop: verticalScale(30) }}>
                <Image style={{ height: verticalScale(190), width: verticalScale(200) }} source={GUEST_POSTER} />
                <View style={{ paddingVertical: verticalScale(20) }}>
                  <Text style={{ fontFamily: fonts.heavy, color: colors.blackCommonColor, fontSize: verticalScale(20) }}>Enhance App Experience</Text>
                </View>
                <View style={{ paddingVertical: verticalScale(20), paddingTop: 0 }}>
                  <Text style={{ fontFamily: fonts.light, color: colors.blackCommonColor, fontSize: verticalScale(15), textAlign: 'center' }}>For a more comprehensive experience of the app, please log in or register.</Text>
                </View>
              </View>
              <View style={{ flex: 2.8, justifyContent: 'center', alignItems: 'center' }}>
                <Button buttonText={'Sign In/Sign Up'} onPress={handleSignIn} />
              </View>
            </View>
          </Animated.View>
        }



      </View>
    </View>
  );
};
export default ProfileView;
