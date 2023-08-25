import React, { ReactNode } from "react";
import { View, Text, Image, ScrollView, ListRenderItem, FlatList, TouchableOpacity, GestureResponderEvent } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { LINE_IMAGE, SEE_ALL_ARROW, USER_ICON } from "../../../../theme/constantImages";
import StarRating from "../../../../components/RatingComponent/Rating";
import { fonts } from "../../../../theme/Fonts";
import styles from "./styles";
import strings from "../../../../components/locales";
import moment from "moment";

interface AccountViewInterface {
  userData: any;
  handleSeeAll(activeListing: readonly any[] | null | undefined, arg1: string): void;
  longText: any;
  maxLength: any;
  toggleExpand: ((event: GestureResponderEvent) => void) | undefined;
  isExpanded: any;
  displayedContent: ReactNode;
  handleFollowFollowing(arg0: number): void;
  activeListing: readonly any[] | null | undefined;
  handleactiveListing: ListRenderItem<any> | null | undefined;
  soldHat: readonly any[] | null | undefined;
  handlesoldHat: ListRenderItem<any> | null | undefined;
}

const AccountView = (props: AccountViewInterface) => {
  return (
    <View style={{ flex: 1, paddingHorizontal: verticalScale(15), paddingTop: verticalScale(10) }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.contentTextContainer}>
          <Text style={styles.contentTitleStyle}>Active Listing</Text>
          <TouchableOpacity onPress={() => props.handleSeeAll(props.activeListing, 'Active Listing')} style={styles.seeAllContainer}>
            <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
            <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
          </TouchableOpacity>
        </View>
        <FlatList
          data={props.activeListing}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_item, index) => `_key${index.toString()}`}
          contentContainerStyle={styles.flatListContentStyle}
          renderItem={props.handleactiveListing}
        />
        <Image style={styles.borderStyles} source={LINE_IMAGE} />
        <View style={styles.contentTextContainer}>
          <Text style={styles.contentTitleStyle}>Sold Hat</Text>
          <TouchableOpacity onPress={() => props.handleSeeAll(props.soldHat, 'Sold Hat')} style={styles.seeAllContainer}>
            <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
            <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
          </TouchableOpacity>
        </View>
        <FlatList
          data={props.soldHat}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_item, index) => `_key${index.toString()}`}
          numColumns={3}
          renderItem={props.handlesoldHat}
        />
      </ScrollView>
    </View>
  );
};

export default AccountView;
