import React from "react";
import { FlatList, Image, ListRenderItem, Text, View } from "react-native";
import StarRating from "../../../../components/RatingComponent/Rating";
import { LINE_IMAGE, RIGHT_IMAGE_ARROW } from "../../../../theme/constantImages";
import styles from "./styles";

interface reviewInterface {
  handleReviewList: ListRenderItem<number> | null | undefined;
  
}
const ReviewView = (props: reviewInterface) => {
  return (
    <View style={styles.reviewMainContainer}>
      <View style={styles.reviewContain}>
        <View>
          <Text style={styles.ratingTextStyle}>4.0</Text>
          <StarRating  disable={true}  totalStars={5} selectedStars={3} onRate={(e: any) => { }} />
        </View>
        <View style={styles.rateProfileView}>
          <View style={styles.reviewCountContainer}>
            <Text style={styles.reviewCountText}>12K</Text>
            <Text style={styles.reviewTextStyle}>Reviews</Text>
          </View>
          <Image style={styles.rightArrowImage} source={RIGHT_IMAGE_ARROW} />
        </View>
      </View>
      <Image style={styles.borderStyles} source={LINE_IMAGE} />
      {/* <Text style={styles.mostRecentText}>Most Recent</Text> */}
      <FlatList
        showsVerticalScrollIndicator={false}
        data={[1, 2, 3, 4, 5, 6, 7, 8]}
        renderItem={props.handleReviewList}
      />
    </View>
  );
};

export default ReviewView;
