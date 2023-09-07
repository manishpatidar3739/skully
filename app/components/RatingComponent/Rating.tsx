import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { RATING_STAR, RATING_STAR_2 } from '../../theme/constantImages';
import { verticalScale } from '../../utils/scale';

interface StarRatingInterface {
  selectedStars: any;
  onRate(newRating: number): unknown;
  totalStars?:any;
  starStyle?:any;
  disable?:any;
}
const StarRating = (props:StarRatingInterface) => {
  const [rating, setRating] = useState(props.selectedStars);
  
  const handleStarPress = (newRating: number) => {
    setRating(newRating);
    props.onRate(newRating);
  };

  return (
    <View style={styles.starContainer}>
      {[...Array(props.totalStars)].map((_, index) => (
        <TouchableOpacity
          key={index}
          disabled={props.disable}
          onPress={() => handleStarPress(index + 1)}
        >
          <Image 
            style={[styles.star,props.starStyle]}
            source={index < rating ? RATING_STAR : RATING_STAR_2}
          />
        </TouchableOpacity>
      ))}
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
