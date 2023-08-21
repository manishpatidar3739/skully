import React from "react";
import { View, Keyboard, TouchableOpacity, FlatList } from "react-native";
import styles from "./styles";

interface FollowersInterface {
  handleFollowersList: any;
  followersList: any;
}
const Followers = (props: FollowersInterface) => {
  return (
    <View style={styles.mainContainer}>
      <FlatList
        data={props.followersList}
        showsVerticalScrollIndicator={false}
        renderItem={props.handleFollowersList}
      />
    </View>
  );
};

export default Followers;
