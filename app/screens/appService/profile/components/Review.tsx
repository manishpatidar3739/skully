import React from "react";
import { FlatList, Image, ListRenderItem, Text, View } from "react-native";
import StarRating from "../../../../components/RatingComponent/Rating";
import { LINE_IMAGE, RIGHT_IMAGE_ARROW } from "../../../../theme/constantImages";
import styles from "./styles";
import { TouchableOpacity } from "react-native";
import { GestureResponderEvent } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";
import { colors } from "../../../../theme/colors";

interface reviewInterface {
  reviewListing: any;
  userData: any;
  handleReviewNavigation: ((event: GestureResponderEvent) => void) | undefined;
  handleReviewList: ListRenderItem<number> | null | undefined;

}
const ReviewView = (props: reviewInterface) => {
  return (
    <View style={styles.reviewMainContainer}>
      <View style={styles.reviewContain}>
        <View>
          <Text style={styles.ratingTextStyle}>{props?.userData?.data?.data?.attributes?.rating > 0 ? props?.userData?.data?.data?.attributes?.rating : 0}</Text>
          <StarRating disable={true} totalStars={5} selectedStars={props?.userData?.data?.data?.attributes?.rating} onRate={(e: any) => { }} />
        </View>
        <TouchableOpacity onPress={props.handleReviewNavigation} style={styles.rateProfileView}>
          <View style={styles.reviewCountContainer}>
            <Text style={[styles.reviewCountText, { textAlign: 'center' }]}>{props?.reviewListing?.length > 0 ? props?.reviewListing?.length : 0}</Text>
            <Text style={styles.reviewTextStyle}>Reviews</Text>
          </View>
          <Image style={styles.rightArrowImage} source={RIGHT_IMAGE_ARROW} />
        </TouchableOpacity>

      </View>
      <Image style={styles.borderStyles} source={LINE_IMAGE} />
      <FlatList
        showsVerticalScrollIndicator={false}
        data={props.reviewListing?.slice(0, 5)}
        ListEmptyComponent={() => {
          return (
            <View style={{ height: verticalScale(40), marginTop: verticalScale(30) }}>
              <Text style={{ fontFamily: fonts.heavy, textAlign: 'center', fontSize: verticalScale(16), color: colors.blackCommonColor }}>Review listing not available</Text>
            </View>
          )
        }}
        renderItem={props.handleReviewList}
      />
    </View>
  );
};

export default ReviewView;
