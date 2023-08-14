import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Header from "../../../../components/Header";
import { NOTIFICATION_ICON, SETTINGS_ICON } from "../../../../theme/constantImages";
import { colors } from "../../../../theme/colors";
import AccountView from "./Account";
import LikesView from "./Likes";
import ReviewView from "./Review";
import styles from "./styles";

interface ProfileViewInterface {
  handleLogout:any;
  handleSelectTab(arg0: number): void;
  selectedTab: number;
  yourPurchase: any;
  handleYourPurchase: any;
  suggestedList: any;
  handleSuggestedList: any;
  likesData: any;
  handleLikesData: any;
  handleReviewList: any;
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
          onPressRightImage={() => console.log("Notification")}
          onPressRightImage2={props.handleLogout}
        />
      </View>
      <View style={styles.secondContainer}>
        <View style={styles.tabContainerStyle}>
          <TouchableOpacity onPress={() => props.handleSelectTab(1)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 1 ? 1 : 0, borderBottomColor: props.selectedTab == 1 ? colors.primaryRedColor : colors.blackCommonColor }]}>
            <Text style={[styles.tabTextStyle, { color: props.selectedTab == 1 ? colors.primaryRedColor : colors.blackCommonColor }]}>Account</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => props.handleSelectTab(2)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 2 ? 1 : 0, borderBottomColor: props.selectedTab == 2 ? colors.primaryRedColor : colors.blackCommonColor }]}>
            <Text style={[styles.tabTextStyle, { color: props.selectedTab == 2 ? colors.primaryRedColor : colors.blackCommonColor }]}>Likes</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => props.handleSelectTab(3)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 3 ? 1 : 0, borderBottomColor: props.selectedTab == 3 ? colors.primaryRedColor : colors.blackCommonColor }]}>
            <Text style={[styles.tabTextStyle, { color: props.selectedTab == 3 ? colors.primaryRedColor : colors.blackCommonColor }]}>Reviews</Text>
          </TouchableOpacity>
        </View>
        {props.selectedTab == 1 &&
          <AccountView
            yourPurchase={props.yourPurchase}
            handleYourPurchase={props.handleYourPurchase}
            suggestedList={props.suggestedList}
            handleSuggestedList={props.handleSuggestedList}
          />
        }
        {props.selectedTab == 2 &&
          <LikesView
            likesData={props.likesData}
            handleLikesData={props.handleLikesData}
          />
        }
        {props.selectedTab == 3 &&
          <ReviewView
          handleReviewList={props.handleReviewList}
          />
        }
      </View>
    </View>
  );
};

export default ProfileView;
