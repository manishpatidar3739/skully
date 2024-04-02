import React from "react";
import { Alert, Image, ListRenderItem, TouchableOpacity, View } from "react-native";
import { FlatList } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import Header from "../../../../components/Header";
import { BACK_ICON, ICON_FILTER_ICON, ICON_GRID_ICON, ICON_LIST_ICON } from "../../../../theme/constantImages";
import styles from "./styles";
import { colors } from "../../../../theme/colors";
import { Text } from "react-native";
import { DimensionsScale } from "../../../../theme/Dimensions";
import { fonts } from "../../../../theme/Fonts";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

interface PurchaseSoldSeeAllInterface {
  isLoading: any;
  renderdata: any;
  handleFilterModal: any;
  handleListData: ListRenderItem<any> | null | undefined;
  handleListGridView: any;
  handleIsListGridView: any;
  isGridView: any;
  data: any;
}

const PurchaseSoldSeeAll = (props: PurchaseSoldSeeAllInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          HeaderText={props?.data?.title}
          leftImg={BACK_ICON}
          isRightHeaderText={true}
          isGoBack={true}
        />
      </View>
      <View style={styles.secondContainer}>
        {props?.isLoading ?
          <FlatList
          data={[{}, {}]}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_item, index) => `_key${index.toString()}`}
          showsVerticalScrollIndicator={false}
            renderItem={() => {
              return (
                <SkeletonPlaceholder borderRadius={4}>
                  <View style={{ width: DimensionsScale.width / 1.1, height: verticalScale(90), marginVertical: 20, marginHorizontal: 30, alignSelf: 'center' }} />
                </SkeletonPlaceholder>
              )
            }}
          />
          :
            <FlatList
              data={props.renderdata}
              showsVerticalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              renderItem={props.handleListData}
              ListEmptyComponent={() => {
                return (
                  <View style={{ height: verticalScale(110), alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(16), color: colors.blackCommonColor, textTransform: 'capitalize' }}>{props?.data?.title} not available</Text>
                  </View>
                )
              }}
            />}
      </View>

    </View>
  );
};

export default PurchaseSoldSeeAll;
