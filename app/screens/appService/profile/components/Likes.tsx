import React from "react";
import { View } from "react-native";
import { FlatList } from "react-native";
import styles from "./styles";

const LikesView = (props: any) => {
  return (
    <View style={{ flex: 1 }}>
            <FlatList
              data={props.likesData}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              contentContainerStyle={styles.likesFlatListContentStyle}
              renderItem={props.handleLikesData}
            />
    </View>
  );
};

export default LikesView;
