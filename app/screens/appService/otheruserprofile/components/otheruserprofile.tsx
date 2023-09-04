import React from "react";
import Header from "../../../../components/Header";
import { BACKGROUND_PROFILE_IMAGE, BACK_ICON, MENU_ICON } from "../../../../theme/constantImages";
import { colors } from "../../../../theme/colors";
import { View, Text, Image, TouchableOpacity, ImageBackground } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { USER_ICON } from "../../../../theme/constantImages";
import StarRating from "../../../../components/RatingComponent/Rating";
import { fonts } from "../../../../theme/Fonts";
import styles from "./styles";
import strings from "../../../../components/locales";
import AccountView from "./Account";
import ReviewView from "./Review";
import Button from "../../../../components/Button";

interface OtherUserProfileInterface {
  userData: any;
  isExpanded: any;
  maxLength: any;
  longText: any;
  displayedContent: any;
  toggleExpand: any;
  handleFollowFollowing(e: number): void;
  handleMenuIcon: any;
  handleLogout: any;
  handleSelectTab(arg0: number): void;
  selectedTab: number;
  activeListing: any;
  handleSeeAll: any;
  handleactiveListing: any;
  soldHat: any;
  handlesoldHat: any;
  likesData: any;
  handleLikesData: any;
  handleReviewList: any;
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
          // leftHeaderText={'Mohit12'}
          RightImage={MENU_ICON}
          leftHeaderContainer={{ flex: 1 }}
          HeaderMiddleTxt={{ flex: 4 }}
          rightHeaderContainer={{ flex: 1 }}
          onPressRightImage={props.handleMenuIcon}
        />
      </View>
      <View style={styles.secondContainer}>
        <ImageBackground source={BACKGROUND_PROFILE_IMAGE} style={styles.profileDetialView}>
          <View style={styles.profileViewContainer}>
            <Image style={styles.userProfileStyle} source={USER_ICON} />
          </View>
          <Text style={styles.userNameTextStyle}>{'Mohit Soni'}</Text>
          <Text style={styles.dateOfBirthText}>{'12 May 2023'}</Text>
          <View>
            <StarRating totalStars={5} selectedStars={3} onRate={(e: any) => { }} />
          </View>
        </ImageBackground>
        <View style={{ paddingHorizontal: verticalScale(20) }}>
          <View style={{ paddingTop: verticalScale(10) }}>
            <Text style={{ fontSize: verticalScale(15), fontFamily: fonts.light, color:colors.blackCommonColor }}>
              {props.displayedContent}
              {props.longText.length > props.maxLength && (
                <TouchableOpacity onPress={props.toggleExpand}>
                  <Text style={{ color: colors.primaryRedColor, top: verticalScale(2), textDecorationLine: 'underline', fontFamily: fonts.light, fontSize: verticalScale(15) }}>{props.isExpanded ? ' less' : '...more'}</Text>
                </TouchableOpacity>
              )}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', paddingTop: verticalScale(10), width: '100%', justifyContent: 'space-between' }}>
            <Button
              buttonText={strings.unfollowText}
              buttonType={'primary'}
              style={{ paddingVertical: verticalScale(11), width: '48%', backgroundColor: colors.secondaryThemeColor }}
            />
            <Button
              buttonText={strings.messageText}
              buttonType={'tertiary'}
              style={{ paddingVertical: verticalScale(11), width: '48%' }}
            />
          </View>
          <View style={styles.followingViewContainer}>
            <TouchableOpacity>
              <Text style={{ color: colors.blackCommonColor, fontSize: verticalScale(18), fontFamily: fonts.heavy }}>14k <Text style={{ color: colors.primaryRedColor, fontFamily: fonts.heavy }}>Followers</Text></Text>
            </TouchableOpacity>
            <Text style={{ color: colors.darkGreyColor, fontSize: verticalScale(16) }}>    |    </Text>
            <TouchableOpacity>
              <Text style={{ color: colors.blackCommonColor, fontSize: verticalScale(18), fontFamily: fonts.heavy }} >14k <Text style={{ color: colors.primaryRedColor, fontFamily: fonts.heavy }}>Following</Text></Text>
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
            handleactiveListing={props.handleactiveListing}
            soldHat={props.soldHat}
            handlesoldHat={props.handlesoldHat}
            handleFollowFollowing={(e) => props.handleFollowFollowing(e)}
            longText={props.longText}
            handleSeeAll={props.handleSeeAll}
            maxLength={props.maxLength}
            displayedContent={props.displayedContent}
            toggleExpand={props.toggleExpand}
            isExpanded={props.isExpanded}
            userData={props.userData}
          />
        }
        {props.selectedTab == 2 &&
          <ReviewView
            handleReviewList={props.handleReviewList}
          />
        }
      </View>
    </View>
  );
};
export default OtherUserProfile;
