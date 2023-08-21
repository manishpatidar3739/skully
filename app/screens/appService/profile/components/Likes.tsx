import React from "react";
import { View } from "react-native";
import { FlatList } from "react-native";
import styles from "./styles";
import { verticalScale } from "../../../../utils/scale";

interface likesInterface{
  likesData: any,
  handleLikesData: any,
}
const LikesView = (props: likesInterface) => {
  return (
    <View style={{ flex: 1 }}>
            <FlatList
              data={props.likesData}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              columnWrapperStyle={styles.likesFlatListContentStyle}
              contentContainerStyle={{ paddingTop: verticalScale(15) }}
              numColumns={3}
              renderItem={props.handleLikesData}
            />
    </View>
  );
};

export default LikesView;
