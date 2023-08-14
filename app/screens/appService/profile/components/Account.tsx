import React from "react";
import { View, Text, Image, ScrollView, ListRenderItem, FlatList } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { LINE_IMAGE, SEE_ALL_ARROW, USER_ICON } from "../../../../theme/constantImages";
import StarRating from "../../../../components/RatingComponent/Rating";
import { fonts } from "../../../../theme/Fonts";
import styles from "./styles";

interface AccountViewInterface {
  yourPurchase: readonly any[] | null | undefined;
  handleYourPurchase: ListRenderItem<any> | null | undefined;
  suggestedList: readonly any[] | null | undefined;
  handleSuggestedList: ListRenderItem<any> | null | undefined;
}

const AccountView = (props: AccountViewInterface) => {
  return (
    <View style={{ flex: 1, paddingHorizontal: verticalScale(15) }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.profileDetialView}>
          <View>
            <Text style={styles.helloUserTextStyle}>Hello, <Text style={styles.userNameTextStyle}>Rahul Rajput</Text></Text>
            <Text style={styles.dateOfBirthText}>12 May, 2023</Text>
          </View>
          <View style={styles.profileViewContainer}>
            <Image style={styles.userProfileStyle} source={USER_ICON} />
          </View>
        </View>
        <View>
          <StarRating totalStars={5} selectedStars={3} onRate={(e: any) => {}} />
          <View style={styles.followingViewContainer}>
            <Text style={{ color: colors.blackCommonColor, fontSize: verticalScale(15), fontFamily: fonts.heavy }}>14k <Text style={{ color: colors.primaryRedColor, fontFamily: fonts.normal }}>Followers</Text></Text>
            <Text style={{ color: colors.darkGreyColor, fontSize: verticalScale(18) }}> | </Text>
            <Text style={{ color: colors.blackCommonColor, fontSize: verticalScale(15), fontFamily: fonts.heavy }} >14k <Text style={{ color: colors.primaryRedColor, fontFamily: fonts.normal }}>Followers</Text></Text>
          </View>
        </View>
        <Image style={styles.borderStyles} source={LINE_IMAGE} />
        <View style={styles.contentTextContainer}>
          <Text style={styles.contentTitleStyle}>Your Purchase</Text>
          <View style={styles.seeAllContainer}>
            <Text style={styles.seeAllTextStyle}>See All </Text>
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
            <Text style={styles.seeAllTextStyle}>See All </Text>
            <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
          </View>
        </View>
        <FlatList
          data={props.suggestedList}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_item, index) => `_key${index.toString()}`}
          contentContainerStyle={styles.flatListContentStyle}
          renderItem={props.handleSuggestedList}
        />
      </ScrollView>
    </View>
  );
};

export default AccountView;
