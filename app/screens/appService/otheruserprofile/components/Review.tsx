import React from "react";
import { FlatList, Image, ListRenderItem, Text, TouchableOpacity, View } from "react-native";
import StarRating from "../../../../components/RatingComponent/Rating";
import { LINE_IMAGE, RIGHT_IMAGE_ARROW } from "../../../../theme/constantImages";
import styles from "./styles";
import { fonts } from "../../../../theme/Fonts";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import Button from "../../../../components/Button";
import { GestureResponderEvent } from "react-native";

interface reviewInterface {
  otherUserProfile: any;
  handleReviewNavigation: ((event: GestureResponderEvent) => void) | undefined;
  handleWriteReview: ((event: GestureResponderEvent) => void) | undefined;
  handleReviewList: ListRenderItem<number> | null | undefined;
  reviewListing: any
}
const ReviewView = (props: reviewInterface) => {
  return (
    <View style={styles.reviewMainContainer}>
      {props?.reviewListing?.length > 0 &&
        <>
          <View style={styles.reviewContain}>
        <View>
          <Text style={styles.ratingTextStyle}>{props?.otherUserProfile?.attributes?.rating > 0 ? props?.otherUserProfile?.attributes?.rating : 0}</Text>
          <StarRating  disable={true}  totalStars={5} selectedStars={props?.otherUserProfile?.attributes?.rating} onRate={(e: any) => { }} />
        </View>
        <TouchableOpacity onPress={props.handleReviewNavigation} style={styles.rateProfileView}>
          <View style={styles.reviewCountContainer}>
            <Text style={[styles.reviewCountText,{textAlign:'center'}]}>{props?.reviewListing?.length > 0 ? props?.reviewListing?.length : 0}</Text>
            <Text style={styles.reviewTextStyle}>Reviews</Text>
          </View>
          <Image style={styles.rightArrowImage} source={RIGHT_IMAGE_ARROW} />
        </TouchableOpacity>
      </View>
       <Image style={styles.borderStyles} source={LINE_IMAGE} />
        </>
      }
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
       <Image style={styles.borderStyles} source={LINE_IMAGE} />
    {/* {props?.otherUserProfile?.attributes?.can_rate &&  */}
    <Button style={{ bottom: verticalScale(30) }} onPress={props.handleWriteReview} buttonText={'Write a review'} />
    {/* } */}
    </View>
  );
};

export default ReviewView;
