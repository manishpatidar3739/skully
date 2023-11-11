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

interface SeeAllComponentInterface {
  isLoading: any;
  renderdata: any;
  handleFilterModal: any;
  handleListData: ListRenderItem<any> | null | undefined;
  handleListGridView: any;
  handleIsListGridView: any;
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
          MainHeadStyle={{textTransform:'none',fontSize:verticalScale(17)}}
          isRightHeaderText={true}
          isGoBack={true}
          RightImage={props.data.isFilter ? null : ICON_FILTER_ICON}
          RightImage2={ICON_LIST_ICON}
          RightImage3={ICON_GRID_ICON}
          // onPressRightImage={props.handleFilterModal}
          onPressRightImage2={props.handleListGridView}
          onPressRightImage3={props.handleIsListGridView}
          rightImageStyle1={{
            paddingHorizontal: verticalScale(0),
            marginRight: verticalScale(0),
          }}
          rightImageStyle2={{
            paddingHorizontal: verticalScale(0),
            marginRight: verticalScale(0),
            tintColor: props.isGridView ? colors.blackCommonColor : colors.primaryRedColor
          }}
          rightImageStyle3={{
            paddingHorizontal: verticalScale(0),
            marginRight: verticalScale(0),
            tintColor: props.isGridView ? colors.primaryRedColor : colors.blackCommonColor
          }}
          rightHeaderContainer={{ flex: props.data.isFilter ? 1.5: 2.5 }}
          HeaderMiddleTxt={{ flex: 3.5 }}
          leftHeaderContainer={{ flex: 1.5 }}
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
          props?.isGridView ?
            <FlatList
              data={props.renderdata}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              renderItem={props.handleRenderData}
              ListEmptyComponent={() => {
                return (
                  <View style={{ height: verticalScale(110), alignItems: 'center', justifyContent: 'center',width: DimensionsScale.width/1.2 }}>
                    <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(16), color: colors.blackCommonColor, textTransform: 'capitalize' }}>{props?.data?.title} not available</Text>
                  </View>
                )
              }}
              contentContainerStyle={{ flexDirection: 'row', flexWrap: 'wrap', alignSelf: props.renderdata.length > 2 ? 'center' : 'flex-start' }}
            />
            :
            <FlatList
              data={props.renderdata}
              showsVerticalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              renderItem={props.handleListData}
              ListEmptyComponent={() => {
                return (
                  <View style={{ height: verticalScale(110), alignItems: 'center', justifyContent: 'center',width: DimensionsScale.width/1.2 }}>
                    <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(16), color: colors.blackCommonColor, textTransform: 'capitalize' }}>{props?.data?.title} not available</Text>
                  </View>
                )
              }}
            />}
      </View>

    </View>
  );
};

export default SeeAllComponent;
