import React from "react";
import { ActivityIndicator, Alert, Image, ListRenderItem, ScrollView, TouchableOpacity, View } from "react-native";
import { FlatList } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import Header from "../../../../components/Header";
import { BACK_ICON, FILTER_CROSS_ICON, ICON_FILTER_ICON, ICON_GRID_ICON, ICON_LIST_ICON } from "../../../../theme/constantImages";
import styles from "./styles";
import { colors } from "../../../../theme/colors";
import { Text } from "react-native";
import { DimensionsScale } from "../../../../theme/Dimensions";
import { fonts } from "../../../../theme/Fonts";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import AnimatedLottieView from "lottie-react-native";
import { IMAGE_GRID_LOADER } from "../../../../theme/lottiejson";
import AnimatedFooterLoader from "./animatedFooterLoader";

interface SeeAllComponentInterface {
  isLoading: any;
  renderdata: any;
  handleFilterModal: any;
  handleListData: ListRenderItem<any> | null | undefined;
  handleListGridView: any;
  handleIsListGridView: any;
  sections: any;
  handleLoadMore: any;
  isGridView: any;
  loading: boolean;
  data: any;
  isFiltered: any;
  handleRemoveFilterItem: any;
  isFilter: any;
  handleRenderData: ListRenderItem<any> | null | undefined;
}

const SeeAllComponent = (props: SeeAllComponentInterface) => {

  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          HeaderText={props.data.title}
          leftImg={BACK_ICON}
          MainHeadStyle={{ textTransform: 'none', fontSize: verticalScale(17) }}
          isRightHeaderText={true}
          isGoBack={true}
          RightImage={props?.isFilter || props?.data?.notFilteredIcon ? null : ICON_FILTER_ICON}
          RightImage2={ICON_LIST_ICON}
          RightImage3={ICON_GRID_ICON}
          onPressRightImage={props.handleFilterModal}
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
          // rightHeaderContainer={{ flex: 2 }}
          // HeaderMiddleTxt={{ flex: 3.5 }}
          // leftHeaderContainer={{ flex: 1 }}
          rightHeaderContainer={{ flex: props?.isFilter || props?.data?.notFilteredIcon ? 1.5 : 2 }}
          HeaderMiddleTxt={{ flex: 3.5 }}
          leftHeaderContainer={{ flex: 1 }}
        />
      </View>
      <View style={styles.secondContainer}>

        {props?.isFiltered && <View style={{ height: props?.sections.length > 0 ? verticalScale(40) : 0 }}>
          <ScrollView horizontal={true}>
            {props?.sections.length > 0 && props?.sections?.map((val: any, index: number) => {
              return (
                <View style={{ flexDirection: 'row' }}>
                  {val.data.map((item: any) => {
                    if (item.checked) {
                      return (
                        <TouchableOpacity onPress={() => props.handleRemoveFilterItem(item, index, val?.title)} style={styles.filterSelectedItemContainer}>
                          <Image style={styles.filterCrossImage} source={FILTER_CROSS_ICON} />
                          <Text style={styles.filterSelectedText}>{item.name}</Text>
                        </TouchableOpacity>
                      )
                    }
                  })}
                </View>
              )
            })}
          </ScrollView>
        </View>}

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
              onEndReached={props.handleLoadMore}
              ListFooterComponent={() => {
                return props.loading ? (
                  <AnimatedFooterLoader />
                ) : null;
              }}
              onEndReachedThreshold={0.2}
              ListEmptyComponent={() => {
                return (
                  <View style={{ height: verticalScale(110), alignItems: 'center', justifyContent: 'center', width: DimensionsScale.width / 1.2 }}>
                    <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(16), color: colors.blackCommonColor, textTransform: 'capitalize' }}>{props?.data?.title} not available</Text>
                  </View>
                )
              }}
              contentContainerStyle={{ flexDirection: 'row', flexWrap: 'wrap', alignSelf: props.renderdata.length > 2 ? 'center' : 'flex-start' }}
            />
            :
            <>
            <FlatList
              data={props.renderdata}
              showsVerticalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              renderItem={props.handleListData}
              ListFooterComponent={() => {
                return props.loading ? (
                 <AnimatedFooterLoader />
                ) : null;
              }}
              onEndReached={props.handleLoadMore}
              onEndReachedThreshold={0.2}
              ListEmptyComponent={() => {
                return (
                  <View style={{ height: verticalScale(110), alignItems: 'center', justifyContent: 'center', width: DimensionsScale.width / 1.2 }}>
                    <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(16), color: colors.blackCommonColor, textTransform: 'capitalize' }}>{props?.data?.title} not available</Text>
                  </View>
                )
              }}
            />
            
            </>
            
        }
      </View>

    </View>
  );
};

export default SeeAllComponent;
