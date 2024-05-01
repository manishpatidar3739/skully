import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { RATING_HALF_STAR, RATING_STAR, RATING_STAR_2 } from '../../theme/constantImages';
import { verticalScale } from '../../utils/scale';

interface StarRatingInterface {
  selectedStars: number; // Rating with decimal support
  onRate(newRating: number): void;
  totalStars: number;
  starStyle?: any;
  resizeMode?: any;
  disable?: boolean;
}

const StarRating = (props: StarRatingInterface) => {
  const [rating, setRating] = useState(props.selectedStars);

  useEffect(() => {
    setRating(props.selectedStars);
  }, [props.selectedStars]);

  const handleStarPress = (newRating: number) => {
    setRating(newRating);
    props.onRate(newRating);
  };

  const renderStars = () => {
    const stars = [];
    for (let index = 0; index < props.totalStars; index++) {
      const isHalfStar = index + 0.5 === rating;
      const isFilledStar = index < Math.floor(rating);

      stars.push(
        <TouchableOpacity
          key={index}
          disabled={props.disable}
          onPress={() => handleStarPress(index + 1)}
        >
          <Image
            style={[styles.star, props.starStyle]}
            resizeMode={props.resizeMode}
            source={isFilledStar ? RATING_STAR : isHalfStar ? RATING_HALF_STAR : RATING_STAR_2}
          />
        </TouchableOpacity>
      );
    }
    return stars;
  };

  return (
    <View style={styles.starContainer}>
      {renderStars()}
    </View>
  );
};

const styles = StyleSheet.create({
  starContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    marginRight: 5,
    width: verticalScale(25),
    height: verticalScale(25),
  },
});

export default StarRating;
