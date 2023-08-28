import React, { useState } from "react";
import {  Image, Text, View } from "react-native";
import SeeAllComponentView from "./component/seeallcomponent";
import styles from "./component/styles";
import { UN_LIKE_IMAGE } from "../../../theme/constantImages";

const SeeAllView = (props:any) => {
  const data = props?.route?.params;
  const [isGridView, setIsGridView] = useState(false);

  function handleRenderData({ item, index }: any) {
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
  function handleListGridView() {
    setIsGridView(!isGridView);
  };
  return (
    <View style={{ flex: 1 }}>
      <SeeAllComponentView 
      isGridView={isGridView}
      data={data}
      handleListGridView={handleListGridView}
      handleRenderData={handleRenderData}
      />
    </View>
  );
};
export default SeeAllView;
