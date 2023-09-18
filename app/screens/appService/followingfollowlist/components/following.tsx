import React from "react";
import { View, FlatList, Text, ActivityIndicator } from "react-native";
import styles from "./styles";
import { fonts } from "../../../../theme/Fonts";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

interface FollowingInterface {
  isLoading: any;
  followingList: any;
  handleFollowingList: any;
}
const Following = (props: FollowingInterface) => {
  return (
    <View style={styles.mainContainer}>
      {props.followingList.length > 0 ? <View style={{ paddingLeft: verticalScale(20), paddingVertical: verticalScale(20) }}>
        <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(14), color: colors.blackCommonColor }}>Most Recent Views</Text>
      </View> : null}
      {props?.isLoading ?
          <FlatList
            data={[{}, {}, {}]}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            renderItem={() => {
              return (
                <SkeletonPlaceholder borderRadius={4}>
                  <View style={styles.skeletonStyle} />
                </SkeletonPlaceholder>
              )
            }}
          />
        :
        <FlatList
          data={props.followingList}
          showsVerticalScrollIndicator={false}
          renderItem={props.handleFollowingList}
          ListEmptyComponent={() => {
            return (
              <View style={{ paddingTop: verticalScale(20) }}>
                <Text style={{ fontFamily: fonts.heavy, color: colors.blackCommonColor, fontSize: verticalScale(16), textAlign: 'center' }}>No Following</Text>
              </View>
            )
          }}
        />}
    </View>
  );
};

export default Following;
