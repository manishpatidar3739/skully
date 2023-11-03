import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Header from "../../../../components/Header";
import { NOTIFICATION_ICON, SETTINGS_ICON } from "../../../../theme/constantImages";
import { colors } from "../../../../theme/colors";
import AccountView from "./Account";
import LikesView from "./Likes";
import ReviewView from "./Review";
import styles from "./styles";
import strings from "../../../../components/locales";
import { fonts } from "../../../../theme/Fonts";

interface ProfileViewInterface {
  handleReviewNavigation: any;
  userData: any;
  isExpanded: any;
  maxLength: any;
  longText: any;
  displayedContent: any;
  toggleExpand: any;
  handleFollowFollowing(e: number): void;
  handleNotification: any;
  handleLogout: any;
  handleSelectTab(arg0: number): void;
  selectedTab: number;
  yourPurchase: any;
  handleSeeAll: any;
  handleYourPurchase: any;
  suggestedList: any;
  handleSuggestedList: any;
  reviewListing: any;
  likesData: any;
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
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          leftImg={false}
          isLeftHeaderText={true}
          leftHeaderText={'Profile'}
          noMiddleLabel={true}
          RightImage={NOTIFICATION_ICON}
          RightImage2={SETTINGS_ICON}
          isNotification={props.isNotificationDot}
          onPressRightImage={props.handleNotification}
          onPressRightImage2={props.handleLogout}
          leftHeaderContainer={{flex:1.5}}
          rightHeaderContainer={{flex:1.5}}
          MainHeadStyle={{flex:3}}
        />
      </View>
      <View style={styles.secondContainer}>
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
            displayedContent={props.displayedContent}
            toggleExpand={props.toggleExpand}
            isExpanded={props.isExpanded}
            userData={props.userData}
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
      </View>
    </View>
  );
};
export default ProfileView;
