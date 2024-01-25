import React from "react";
import { Text, View, Keyboard, TouchableOpacity } from "react-native";
import styles from "./styles";
import { SEARCH_ICON_HEADER, CLOSE_ICON, BACK_ICON } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import { verticalScale } from "../../../../utils/scale";
import Following from "./following";
import Followers from "./followers";

interface FollowingfollowlistInterface {
  isSearching: any;
  selectedTab: number;
  handleSearch: any;
  followersList: any;
  followingList: any;
  handleFollowersList: any;
  handleFollowingList: any;
  selectedUserData: any;
  isLoading: any;
  handleSelectTab(arg0: number): void;
}
const Followingfollowlist = (props: FollowingfollowlistInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.mainHeaderContainer}>
        {props.isSearching ?
          <RNTextInput
            mainContainerInput={styles.mainInputContainer}
            editable={true}
            rightImage={CLOSE_ICON}
            placeholder="Search"
            keyboardType="default"
            showRightImage={true}
            style={{
              width: '82%',
              fontFamily: fonts.light
            }}
            handleRightImage={props.handleSearch}
            notValidWithFormik={true}
            rightIconStyle={styles.rightIconStylesInput}
          /> :
          <Header
            leftImg={BACK_ICON}
            noMiddleLabel={false}
            isLeftHeaderText={true}
            HeaderText={''}
            isGoBack={true}
            isHeaderWithBackBtn={true}
            leftHeaderText={props?.selectedUserData?.username ? props?.selectedUserData?.username : ''}
            // RightImage={SEARCH_ICON_HEADER}
            handleBackButton={props.handleSearch}
            onPressRightImage={props.handleSearch}
            rightHeaderContainer={{ flex: 1 }}
            HeaderMiddleTxt={{ flex: props?.selectedUserData?.username ? 3.2 : 4.2 }}
            leftHeaderContainer={{ flex: props?.selectedUserData?.username ? 1.8 : 0.8 }}
          />
        }
      </View>
      <View style={styles.mainBodyContainer}>
        <View style={styles.tabContainerStyle}>
          <TouchableOpacity onPress={() => props.handleSelectTab(1)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 1 ? 1 : 0, borderBottomColor: props.selectedTab == 1 ? colors.primaryRedColor : colors.blackCommonColor }]}>
            <Text style={[styles.tabTextStyle, { color: props.selectedTab == 1 ? colors.primaryRedColor : colors.blackCommonColor, fontFamily: props.selectedTab == 1 ? fonts.heavy : fonts.light }]}>{props.followersList.length} Followers</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => props.handleSelectTab(2)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 2 ? 1 : 0, borderBottomColor: props.selectedTab == 2 ? colors.primaryRedColor : colors.blackCommonColor }]}>
            <Text style={[styles.tabTextStyle, { color: props.selectedTab == 2 ? colors.primaryRedColor : colors.blackCommonColor, fontFamily: props.selectedTab == 2 ? fonts.heavy : fonts.light }]}>{props.followingList.length} Following</Text>
          </TouchableOpacity>
        </View>

        {props.selectedTab == 1 &&
          <Followers
            handleFollowersList={props.handleFollowersList}
            isLoading={props.isLoading}
            followersList={props.followersList}
          />
        }
        {props.selectedTab == 2 &&
          <Following
            handleFollowingList={props.handleFollowingList}
            followingList={props.followingList}
            isLoading={props.isLoading}
          />
        }
      </View>
    </View>
  );
};

export default Followingfollowlist;
