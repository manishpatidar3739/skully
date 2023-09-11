import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { FlatList } from "react-native";
import styles from "./styles";
import { verticalScale } from "../../../../utils/scale";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import { fonts } from "../../../../theme/Fonts";
import { colors } from "../../../../theme/colors";

interface likesInterface{
  isLoading: any;
  likesData: any,
  handleLikesData: any,
}
const LikesView = (props: likesInterface) => {
  return (
    <View style={{ flex: 1 }}>
       {props?.isLoading ?
                <FlatList
                  data={[{}, {}, {}]}
                  contentContainerStyle={{
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    paddingHorizontal: verticalScale(20),
                    paddingTop: verticalScale(15)
                  }}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(_item, index) => `_key${index.toString()}`}
                  renderItem={() => {
                    return (
                      <SkeletonPlaceholder borderRadius={4}>
                        <TouchableOpacity style={styles.listContain}>
                          <View style={styles.imageMainContain}>
                            <View style={styles.mainHatImageStyle} />
                          </View>
                        </TouchableOpacity>
                      </SkeletonPlaceholder>
                    )
                  }}
                />
                :
            <FlatList
              data={props.likesData}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              // columnWrapperStyle={styles.likesFlatListContentStyle}
              // contentContainerStyle={{  }}
              // numColumns={3}
              contentContainerStyle={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                paddingHorizontal: verticalScale(20),
                paddingTop: verticalScale(15)
              }}
              ListEmptyComponent={() => {
                return(
                  <View>
                  <Text style={{fontFamily:fonts.heavy,color:colors.blackCommonColor,fontSize:verticalScale(16),textAlign:'center'}}>Your wishlist is empty</Text>
                  </View>
                )
              }}
              renderItem={props.handleLikesData}
            />}
    </View>
  );
};

export default LikesView;
