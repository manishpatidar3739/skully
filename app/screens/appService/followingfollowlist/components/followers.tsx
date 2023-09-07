import React from "react";
import { View, FlatList, Text } from "react-native";
import styles from "./styles";
import { fonts } from "../../../../theme/Fonts";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";

interface FollowersInterface {
  handleFollowersList: any;
  followersList: any;
}
const Followers = (props: FollowersInterface) => {
  return (
    <View style={styles.mainContainer}>
      {props.followersList.length > 0 ? <View style={{ paddingLeft: verticalScale(20), paddingVertical: verticalScale(20) }}>
        <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(14), color: colors.blackCommonColor }}>Most Recent Views</Text>
      </View> : null}
      <FlatList
        data={props.followersList}
        showsVerticalScrollIndicator={false}
        renderItem={props.handleFollowersList}
        ListEmptyComponent={() => {
          return (
            <View style={{ paddingTop: verticalScale(20) }}>
              <Text style={{ fontFamily: fonts.heavy, color: colors.blackCommonColor, fontSize: verticalScale(16), textAlign: 'center' }}>No Followers</Text>
            </View>
          )
        }}
      />
    </View>
  );
};

export default Followers;
