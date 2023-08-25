import React from "react";
import { Image, ListRenderItem, Text, View } from "react-native";
import { FlatList } from "react-native";
import styles from "./styles";
import { verticalScale } from "../../utils/scale";
import Header from "../Header";
import { BACK_ICON, UN_LIKE_IMAGE } from "../../theme/constantImages";


const SeeAllComponentView = (props:any) => {
  const data = props?.route?.params;

  function handleLikesData({ item, index }: any) {
    return (
      <View style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <Image style={styles.mainHatImageStyle} source={item.image} />
          <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
        </View>
        <Text numberOfLines={1} style={styles.contentMainTitle}>{item.title}</Text>
        <Text style={styles.hatPriceStyle} >{item.price}</Text>
      </View>
    )
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.firstContainerStyle}>
        <Header
          HeaderText={data.title}
          leftImg={BACK_ICON}
          isRightHeaderText={true}
          isGoBack={true}
        />
      </View>
      <View style={styles.secondContainer}>
        <FlatList
          data={data?.data}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_item, index) => `_key${index.toString()}`}
          columnWrapperStyle={styles.likesFlatListContentStyle}
          contentContainerStyle={{ paddingTop: verticalScale(15) }}
          numColumns={3}
          renderItem={handleLikesData}
        />
      </View>

    </View>
  );
};

export default SeeAllComponentView;
