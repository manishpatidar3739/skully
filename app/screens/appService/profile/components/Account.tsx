import React, { ReactNode } from "react";
import { View, Text, Image, ScrollView, ListRenderItem, FlatList, TouchableOpacity, GestureResponderEvent } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { LINE_IMAGE, SEE_ALL_ARROW, USER_ICON } from "../../../../theme/constantImages";
import StarRating from "../../../../components/RatingComponent/Rating";
import { fonts } from "../../../../theme/Fonts";
import styles from "./styles";
import strings from "../../../../components/locales";

interface AccountViewInterface {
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
    <View style={{ flex: 1, paddingHorizontal: verticalScale(15), paddingTop: verticalScale(10) }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>

        <View style={styles.profileDetialView}>
          <View style={{ flex: 1.8, alignItems: 'center' }}>
            <View style={styles.profileViewContainer}>
              <Image style={styles.userProfileStyle} source={USER_ICON} />
            </View>
          </View>
          <View style={{ flex: 4.2 }}>
            <Text style={styles.helloUserTextStyle}><Text style={styles.userNameTextStyle}>Rahul Rajput</Text></Text>
            <Text style={styles.dateOfBirthText}>12 May, 2023</Text>
            <View>
              <StarRating totalStars={5} selectedStars={3} onRate={(e: any) => { }} />
              <View style={styles.followingViewContainer}>
                <TouchableOpacity onPress={() => props.handleFollowFollowing(1)}>
                  <Text style={{ color: colors.blackCommonColor, fontSize: verticalScale(15), fontFamily: fonts.heavy }}>14k <Text style={{ color: colors.primaryRedColor, fontFamily: fonts.heavy }}>Followers</Text></Text>
                </TouchableOpacity>
                <Text style={{ color: colors.darkGreyColor, fontSize: verticalScale(18) }}> | </Text>
                <TouchableOpacity onPress={() => props.handleFollowFollowing(2)}>
                  <Text style={{ color: colors.blackCommonColor, fontSize: verticalScale(15), fontFamily: fonts.heavy }} >14k <Text style={{ color: colors.primaryRedColor, fontFamily: fonts.heavy }}>Following</Text></Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
        <View>
          <Text style={{ fontSize: verticalScale(15), fontFamily: fonts.light }}>
            {props.displayedContent}
            {props.longText.length > props.maxLength && (
              <TouchableOpacity onPress={props.toggleExpand}>
                <Text style={{ color: colors.primaryRedColor, top: verticalScale(2), textDecorationLine: 'underline', fontFamily: fonts.light, fontSize: verticalScale(15) }}>{props.isExpanded ? ' less' : '...more'}</Text>
              </TouchableOpacity>
            )}
          </Text>
        </View>
        <Image style={styles.borderStyles} source={LINE_IMAGE} />
        <View style={styles.contentTextContainer}>
          <Text style={styles.contentTitleStyle}>Your Purchase</Text>
          <View style={styles.seeAllContainer}>
            <Text style={styles.seeAllTextStyle}>{strings.seeAllText} </Text>
            <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
          </View>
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
          <Text style={styles.contentTitleStyle}>Most Popular Hats</Text>
          <View style={styles.seeAllContainer}>
            <Text style={styles.seeAllTextStyle}>{strings.seeAllText} </Text>
            <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
          </View>
        </View>
        <FlatList
          data={props.suggestedList}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_item, index) => `_key${index.toString()}`}
          contentContainerStyle={{ paddingTop: verticalScale(15) }}
          numColumns={3}
          renderItem={props.handleSuggestedList}
        />
      </ScrollView>
    </View>
  );
};

export default AccountView;
