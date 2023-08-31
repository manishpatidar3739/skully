import React from "react";
import { Alert, Image, ListRenderItem, View } from "react-native";
import { FlatList } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import Header from "../../../../components/Header";
import { BACK_ICON, ICON_FILTER_ICON, ICON_GRID_ICON, ICON_LIST_ICON } from "../../../../theme/constantImages";
import styles from "./styles";
import { colors } from "../../../../theme/colors";

interface SeeAllComponentInterface {
  handleFilterModal: any;
  handleListData: ListRenderItem<any> | null | undefined;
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
          RightImage={ICON_FILTER_ICON}
          RightImage2={ICON_LIST_ICON}
          RightImage3={ICON_GRID_ICON}
          onPressRightImage={props.handleFilterModal}
          onPressRightImage2={props.handleListGridView}
          onPressRightImage3={props.handleListGridView}
          rightImageStyle1={{
            paddingHorizontal: verticalScale(0),
            marginRight: verticalScale(0),
          }}
          rightImageStyle2={{
            paddingHorizontal: verticalScale(0),
            marginRight: verticalScale(0),
            tintColor: props.isGridView ? colors.blackCommonColor: colors.primaryRedColor
          }}
          rightImageStyle3={{
            paddingHorizontal: verticalScale(0),
            marginRight: verticalScale(0),
            tintColor: props.isGridView ? colors.primaryRedColor:  colors.blackCommonColor
          }}
          rightHeaderContainer={{flex:2.5}}
          HeaderMiddleTxt={{flex:3.5}}
          leftHeaderContainer={{flex:1.5}}
        />
      </View>
      <View style={styles.secondContainer}>
     {props?.isGridView ?    <FlatList
          data={props.data?.data}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_item, index) => `_key${index.toString()}`}
          renderItem={props.handleRenderData}
          // columnWrapperStyle={styles.likesFlatListContentStyle}
          // contentContainerStyle={{ paddingTop: verticalScale(15) }}
          contentContainerStyle={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            paddingHorizontal:verticalScale(15)
          }}
        />:
        <FlatList
          data={props.data?.data}
          showsVerticalScrollIndicator={false}
          keyExtractor={(_item, index) => `_key${index.toString()}`}
          renderItem={props.handleListData}
          contentContainerStyle={styles.likesFlatListContentStyle}
        />}
      </View>

    </View>
  );
};

export default SeeAllComponent;
