import React from "react";
import { View, Keyboard, TouchableOpacity, FlatList } from "react-native";
import styles from "./styles";

interface FollowingInterface {
  followingList: any;
  handleFollowingList: any;
}
const Following = (props: FollowingInterface) => {
  return (
    <View style={styles.mainContainer}>
      <FlatList
        data={props.followingList}
        showsVerticalScrollIndicator={false}
        renderItem={props.handleFollowingList}
      />
    </View>
  );
};

export default Following;
