import React from "react";
import Header from "../../../../components/Header";
import { BACKGROUND_PROFILE_IMAGE, BACK_ICON, MENU_ICON } from "../../../../theme/constantImages";
import { colors } from "../../../../theme/colors";
import { View, Text, Image, TouchableOpacity, ImageBackground, ScrollView } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { USER_ICON } from "../../../../theme/constantImages";
import StarRating from "../../../../components/RatingComponent/Rating";
import { fonts } from "../../../../theme/Fonts";
import styles from "./styles";
import strings from "../../../../components/locales";
import AccountView from "./Account";
import ReviewView from "./Review";
import Button from "../../../../components/Button";
import { BASEURL } from "../../../../services/config";
import moment from "moment";
import ImageLoader from "../../../../components/ImageLoader/imageloader";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

interface OtherUserProfileInterface {
  handleReviewNavigation: any;
  isFollowing: any;
  handleFollowUnfollow: any;
  otherUserProfile: any;
  userData: any;
  isExpanded: any;
  isLoading: any;
  maxLength: any;
  longText: any;
  handleMesssage: any;
  displayedContent: any;
  toggleExpand: any;
  handleFollowFollowing(e: number): void;
  handleMenuIcon: any;
  handleLogout: any;
  handleSelectTab(arg0: number): void;
  selectedTab: number;
  reviewListing: any;
  activeListing: any;
  publishedHat: any;
  handleSeeAll: any;
  handleactiveListing: any;
  handlePublishedHat: any;
  soldHat: any;
  handlesoldHat: any;
  activeLisitngLabel: any;
  soldHatsLabel: any;
  handleReviewList: any;
  publishedHatsLabel: any;
  handleWriteReview: any;
}

const OtherUserProfile = (props: OtherUserProfileInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          leftImg={BACK_ICON}
          noMiddleLabel={false}
          isLeftHeaderText={true}
          HeaderText={'Profile'}
          isGoBack={true}
          isHeaderWithBackBtn={true}
          RightImage={MENU_ICON}
          leftHeaderContainer={{ flex: 1 }}
          HeaderMiddleTxt={{ flex: 4 }}
          rightHeaderContainer={{ flex: 1 }}
          onPressRightImage={props.handleMenuIcon}
        />
      </View>
      <View style={styles.secondContainer}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>

          <ImageBackground source={{ uri: props?.otherUserProfile?.attributes?.banner_picture_url }} style={styles.profileDetialView}>
            <View style={styles.profileViewContainer}>
              <ImageLoader mainImageStyle={styles.userProfileStyle} source={{ uri: props?.otherUserProfile?.attributes?.profile_picture_url }} />
            </View>
            <Text style={styles.userNameTextStyle}>{props?.otherUserProfile?.attributes?.username}</Text>
            <Text style={styles.dateOfBirthText}>{props?.otherUserProfile?.attributes?.created_at ? moment(props?.otherUserProfile?.attributes?.created_at).format('D MMMM YYYY') : ''}</Text>
            <View>
              <StarRating disable={true} totalStars={5} selectedStars={props?.otherUserProfile?.attributes?.rating} onRate={(e: any) => { }} />
            </View>
          </ImageBackground>
          <View style={{ paddingHorizontal: verticalScale(20) }}>
            <View style={{ paddingTop: verticalScale(10),alignItems:'center' }}>
              <Text style={styles.displyaedText}>
                {props.displayedContent}
                {props.longText.length > props.maxLength && (
                  <TouchableOpacity onPress={props.toggleExpand}>
                    <Text style={styles.bioDataText}>{props.isExpanded ? ' less' : '...more'}</Text>
                  </TouchableOpacity>
                )}
              </Text>
            </View>
            {props.isLoading ?
              <SkeletonPlaceholder>
                <View>
                <View style={[styles.followButtonView]} />
                <View style={[styles.followButtonView]} />
                </View>
              </SkeletonPlaceholder>
              :
              <View style={styles.unfollowMessageContainer}>
                <>
                  <Button
                    buttonText={props.isFollowing ? strings.unfollowText : strings.followLabel}
                    buttonType={'primary'}
                    onPress={() => props.handleFollowUnfollow()}
                    style={[styles.followButtonView, { backgroundColor: colors.secondaryThemeColor }]}
                  />
                  <Button
                    buttonText={strings.messageText}
                    buttonType={'tertiary'}
                    style={styles.followButtonView}
                    onPress={props.handleMesssage}
                  />
                </>
              </View>}
            <View style={styles.followingViewContainer}>
              <TouchableOpacity onPress={() => props.handleFollowFollowing(1)}>
                <Text style={styles.followersText}>{props?.otherUserProfile?.attributes?.followers_count} <Text style={{ color: colors.primaryRedColor, fontFamily: fonts.heavy }}>{strings.followersText}</Text></Text>
              </TouchableOpacity>
              <Text style={{ color: colors.darkGreyColor, fontSize: verticalScale(16) }}>    |    </Text>
              <TouchableOpacity onPress={() => props.handleFollowFollowing(2)}>
                <Text style={styles.followersText} >{props?.otherUserProfile?.attributes?.following_count} <Text style={{ color: colors.primaryRedColor, fontFamily: fonts.heavy }}>{strings.followingLabel}</Text></Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.tabContainerStyle}>
            <TouchableOpacity onPress={() => props.handleSelectTab(1)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 1 ? 1 : 0, borderBottomColor: props.selectedTab == 1 ? colors.primaryRedColor : colors.blackCommonColor }]}>
              <Text style={[styles.tabTextStyle, { color: props.selectedTab == 1 ? colors.primaryRedColor : colors.blackCommonColor, fontFamily: props.selectedTab == 1 ? fonts.heavy : fonts.light }]}>{strings.accountLabel}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => props.handleSelectTab(2)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 2 ? 1 : 0, borderBottomColor: props.selectedTab == 2 ? colors.primaryRedColor : colors.blackCommonColor }]}>
              <Text style={[styles.tabTextStyle, { color: props.selectedTab == 2 ? colors.primaryRedColor : colors.blackCommonColor, fontFamily: props.selectedTab == 2 ? fonts.heavy : fonts.light }]}>{strings.reviewLabel}</Text>
            </TouchableOpacity>
          </View>
          {props.selectedTab == 1 &&
            <AccountView
              activeListing={props.activeListing}
              isLoading={props.isLoading}
              publishedHat={props.publishedHat}
              handleactiveListing={props.handleactiveListing}
              handlePublishedHat={props.handlePublishedHat}
              soldHat={props.soldHat}
              handlesoldHat={props.handlesoldHat}
              longText={props.longText}
              handleSeeAll={props.handleSeeAll}
              maxLength={props.maxLength}
              displayedContent={props.displayedContent}
              toggleExpand={props.toggleExpand}
              isExpanded={props.isExpanded}
              userData={props.userData}
              activeLisitngLabel={props.activeLisitngLabel}
              publishedHatsLabel={props.publishedHatsLabel}
              soldHatsLabel={props.soldHatsLabel}
            />
          }
          {props.selectedTab == 2 &&
            <ReviewView
              handleReviewList={props.handleReviewList}
              reviewListing={props.reviewListing}
              handleWriteReview={props.handleWriteReview}
              handleReviewNavigation={props.handleReviewNavigation}
              otherUserProfile={props.otherUserProfile}
            />
          }
        </ScrollView>
      </View>
    </View>
  );
};
export default OtherUserProfile;
