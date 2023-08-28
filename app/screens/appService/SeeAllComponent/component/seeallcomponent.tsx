import React from "react";
import { Alert, Image, ListRenderItem, Text, View } from "react-native";
import { FlatList } from "react-native";
import styles from "./styles";
import { verticalScale } from "../../../../utils/scale";
import Header from "../../../../components/Header";
import { BACK_ICON, ICON_FILTER_ICON, ICON_GRID_ICON, ICON_LIST_ICON } from "../../../../theme/constantImages";


interface SeeAllComponentInterface {
  handleListGridView: any;
  isGridView: any;
  data: any;
  handleRenderData: ListRenderItem<any> | null | undefined;
}

const SeeAllComponent = (props: SeeAllComponentInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          HeaderText={props.data.title}
          leftImg={BACK_ICON}
          isRightHeaderText={true}
          isGoBack={true}
          // RightImage={ICON_FILTER_ICON}
          // RightImage2={ICON_LIST_ICON}
          // RightImage3={ICON_GRID_ICON}
          // onPressRightImage2={props.handleListGridView}
          rightImageStyle={{
            paddingHorizontal: verticalScale(20),
            marginRight: verticalScale(2)
          }}
        />
      </View>
      <View style={styles.secondContainer}>
        <FlatList
          data={props.data?.data}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_item, index) => `_key${index.toString()}`}
          horizontal={props.isGridView}
          renderItem={props.handleRenderData}
          columnWrapperStyle={styles.likesFlatListContentStyle}
          contentContainerStyle={{ paddingTop: verticalScale(15) }}
          numColumns={3}
        />
      </View>

    </View>
  );
};

export default SeeAllComponent;
