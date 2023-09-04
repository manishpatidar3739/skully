import React, { ReactNode } from "react";
import { View, Text, Image, ScrollView, ListRenderItem, FlatList, TouchableOpacity, GestureResponderEvent, ImageBackground } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { BACKGROUND_PROFILE_IMAGE, LINE_IMAGE, NO_IMAGE_PROFILE, SEE_ALL_ARROW, USER_ICON } from "../../../../theme/constantImages";
import StarRating from "../../../../components/RatingComponent/Rating";
import { fonts } from "../../../../theme/Fonts";
import styles from "./styles";
import strings from "../../../../components/locales";
import moment from "moment";
import { BASEURL } from "../../../../services/config";

interface AccountViewInterface {
  userData: any;
  handleSeeAll(yourPurchase: readonly any[] | null | undefined, arg1: string): void;
  longText: any;
  maxLength: any;
  toggleExpand: ((event: GestureResponderEvent) => void) | undefined;
  isExpanded: any;
  displayedContent: ReactNode;
  handleFollowFollowing(arg0: number): void;
  yourPurchase: readonly any[] | null | undefined;
  handleYourPurchase: ListRenderItem<any> | null | undefined;
  suggestedList: readonly any[] | null | undefined;
  handleSuggestedList: ListRenderItem<any> | null | undefined;
}

const AccountView = (props: AccountViewInterface) => {
  return (
    <View style={{ flex: 1, paddingTop: verticalScale(10) }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        <ImageBackground style={styles.imageBackGroundStyle} source={{ uri: BASEURL + props?.userData?.data?.data?.attributes?.banner_picture }}>
          <View style={styles.profileViewContainer}>
            <Image style={styles.userProfileStyle} source={props?.userData?.data?.data?.attributes?.profile_picture ? { uri: BASEURL + props?.userData?.data?.data?.attributes?.profile_picture } : NO_IMAGE_PROFILE} />
          </View>
          <Text style={styles.userNameTextStyle}>{props?.userData?.data?.data?.attributes?.name}</Text>
          <Text style={styles.dateOfBirthText}>{props?.userData?.data?.data?.attributes?.birthday ? moment(props?.userData?.data?.data?.attributes?.birthday).format('D MMMM YYYY') : ''}</Text>
          <View>
            <StarRating totalStars={5} selectedStars={3} onRate={(e: any) => { }} />
          </View>
        </ImageBackground>
        <View style={{ flex: 1, paddingHorizontal: verticalScale(15) }}>
          <View style={{ paddingTop: verticalScale(15) }}>
            <Text style={{ fontSize: verticalScale(14), fontFamily: fonts.light, color: colors.blackCommonColor, textAlign: 'center' }}>
              {props.displayedContent}
              {props?.longText?.length > props.maxLength && (
                <TouchableOpacity onPress={props.toggleExpand}>
                  <Text style={{ color: colors.primaryRedColor, top: verticalScale(2), textDecorationLine: 'underline', fontFamily: fonts.light, fontSize: verticalScale(15) }}>{props.isExpanded ? ' less' : '...more'}</Text>
                </TouchableOpacity>
              )}
            </Text>
            <View style={styles.followingViewContainer}>
              <TouchableOpacity onPress={() => props.handleFollowFollowing(1)}>
                <Text style={{ color: colors.blackCommonColor, fontSize: verticalScale(18), fontFamily: fonts.heavy }}>{props?.userData?.data?.data?.attributes?.followers_count} <Text style={{ color: colors.primaryRedColor, fontFamily: fonts.heavy }}>Followers</Text></Text>
              </TouchableOpacity>
              <Text style={{ color: colors.darkGreyColor, fontSize: verticalScale(18) }}> | </Text>
              <TouchableOpacity onPress={() => props.handleFollowFollowing(2)}>
                <Text style={{ color: colors.blackCommonColor, fontSize: verticalScale(18), fontFamily: fonts.heavy }} >{props?.userData?.data?.data?.attributes?.following_count} <Text style={{ color: colors.primaryRedColor, fontFamily: fonts.heavy }}>Following</Text></Text>
              </TouchableOpacity>
            </View>
          </View>
          <Image style={styles.borderStyles} source={LINE_IMAGE} />
          <View style={styles.contentTextContainer}>
            <Text style={styles.contentTitleStyle}>Your Purchase</Text>
            <TouchableOpacity onPress={() => props.handleSeeAll(props.yourPurchase, 'Your Purchase')} style={styles.seeAllContainer}>
              <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
              <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={props.yourPurchase}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            contentContainerStyle={styles.flatListContentStyle}
            renderItem={props.handleYourPurchase}
          />
          <Image style={styles.borderStyles} source={LINE_IMAGE} />
          <View style={styles.contentTextContainer}>
            <Text style={styles.contentTitleStyle}>Suggested for You</Text>
            <TouchableOpacity onPress={() => props.handleSeeAll(props.suggestedList, 'Suggested for You')} style={styles.seeAllContainer}>
              <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
              <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={props.suggestedList}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            numColumns={3}
            renderItem={props.handleSuggestedList}
          />
        </View>

      </ScrollView>
    </View>
  );
};

export default AccountView;
