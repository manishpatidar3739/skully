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
            leftHeaderText={'user'}
            RightImage={SEARCH_ICON_HEADER}
            handleBackButton={props.handleSearch}
            onPressRightImage={props.handleSearch}
          />
        }
      </View>
      <View style={styles.mainBodyContainer}>
        <View style={styles.tabContainerStyle}>
          <TouchableOpacity onPress={() => props.handleSelectTab(1)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 1 ? 1 : 0, borderBottomColor: props.selectedTab == 1 ? colors.primaryRedColor : colors.blackCommonColor }]}>
            <Text style={[styles.tabTextStyle, { color: props.selectedTab == 1 ? colors.primaryRedColor : colors.blackCommonColor, fontFamily: props.selectedTab == 1 ? fonts.heavy : fonts.light }]}>14k Followers</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => props.handleSelectTab(2)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 2 ? 1 : 0, borderBottomColor: props.selectedTab == 2 ? colors.primaryRedColor : colors.blackCommonColor }]}>
            <Text style={[styles.tabTextStyle, { color: props.selectedTab == 2 ? colors.primaryRedColor : colors.blackCommonColor, fontFamily: props.selectedTab == 2 ? fonts.heavy : fonts.light }]}>14k Following</Text>
          </TouchableOpacity>
        </View>

        <View style={{ paddingLeft: verticalScale(20), paddingVertical: verticalScale(20) }}>
          <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(14) }}>Most Recent Views</Text>
        </View>

        {props.selectedTab == 1 &&
          <Followers
            handleFollowersList={props.handleFollowersList}
            followersList={props.followersList}
          />
        }
        {props.selectedTab == 2 &&
          <Following
            handleFollowingList={props.handleFollowingList}
            followingList={props.followingList}
          />
        }
      </View>
    </View>
  );
};

export default Followingfollowlist;
