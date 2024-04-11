import React from "react";
import { View, ScrollView, TouchableOpacity, ListRenderItem, FlatList, GestureResponderEvent, Text, Platform, ActivityIndicator } from "react-native";
import styles from "./styles";
import { fonts } from "../../../../theme/Fonts";
import { SEARCH_ICON_HEADER, SEARCH_BACK_ICON, FILTER_ICON, LINE_IMAGE, SEE_ALL_ARROW, FILTER_CROSS_ICON, FILTER_BUTTON, HEADER_BACK_ICON, BACK_ICON_BTN, CROSS_MODAL_ICON } from "../../../../theme/constantImages";
import RNTextInput from "../../../../components/Input/RNTextInput";
import Header from "../../../../components/Header";
import strings from "../../../../components/locales";
import { Image } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import Button from "../../../../components/Button";
import { DimensionsScale } from "../../../../theme/Dimensions";
import AnimatedFooterLoader from "../../SeeAllComponent/component/animatedFooterLoader";
import AnimatedLottieView from "lottie-react-native";
import { IMAGE_GRID_LOADER } from "../../../../theme/lottiejson";

interface SearchingHatsInterface {
  loading: any;
  handleLoadMore: any;
  handleFilterTabs(arg0: number): void;
  filterTabs: number;
  handleSearchKey(e: string): void;
  handleRemoveFilterItem(item: any, index: number, val: any): void;
  handlePopularList(item: any, index: number): void;
  handleClearValue: any;
  handlePeopleFilterData: any;
  peopleFilterData: any;
  sections: any;
  isLoading: any;
  handleFilterModal: ((event: GestureResponderEvent) => void) | undefined;
  recentData: any;
  handleRecentData: ListRenderItem<any> | null | undefined;
  handleBack: ((event: GestureResponderEvent) => void) | undefined;
  filterData: any;
  searchInput: any;
  handlefilterData: any;
  popularList: any;
  handleInputSearchKey: any;
  filteredData: boolean;
}
const SearchingHats = (props: SearchingHatsInterface) => {
  return (
    <View style={[styles.mainContainer, { backgroundColor: colors.primaryThemeGradient }]}>
      <View style={{}}>
        <View style={{ paddingHorizontal: verticalScale(20), flexDirection: 'row', alignItems: 'center', paddingTop: verticalScale(30) }}>

          <View style={{ flex: 0.5, alignItems: 'center', justifyContent: 'center' }}>
            <TouchableOpacity onPress={props.handleBack}>
              <Image resizeMode="contain" style={{ width: verticalScale(30), height: verticalScale(30), right: 5 }} source={BACK_ICON_BTN} />
            </TouchableOpacity>
          </View>
          <View style={{ flex: 4.2, justifyContent: 'center' }}>
            <RNTextInput
              mainContainerInput={[styles.mainInputContainer, { width: '100%' }]}
              editable={true}
              rightImage={props?.searchInput?.length > 0 ? CROSS_MODAL_ICON : SEARCH_ICON_HEADER}
              placeholder="Search by name"
              keyboardType="default"
              onChangeText={(e) => props.handleInputSearchKey(e)}
              autoFocus
              showRightImage={true}
              style={{
                width: '50%',
                fontFamily: fonts.light,
                color: colors.blackCommonColor
              }}
              value={props.searchInput}
              onSubmitEditing={props.handleSearchKey}
              handleRightImage={props?.searchInput?.length > 0 ? props.handleClearValue : props.handleSearchKey}
              notValidWithFormik={true}
              rightIconStyle={styles.rightIconStylesInput}
            />
          </View>

          <View style={{ flex: 0.8, alignItems: 'center', justifyContent: 'center' }}>
            <TouchableOpacity onPress={props.handleFilterModal}>
              <Image resizeMode="contain" style={{ width: verticalScale(40), height: verticalScale(40), top: 5 }} source={FILTER_BUTTON} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: verticalScale(20), paddingVertical: verticalScale(10) }}>
        <ScrollView horizontal={true} style={{ width: '100%' }} contentContainerStyle={{ flexDirection: 'row' }}>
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
      </View>
      <View style={{}}>
        <Image style={[styles.borderStyles, { marginVertical: verticalScale(0), marginHorizontal: verticalScale(20), }]} source={LINE_IMAGE} />
       
        {props?.filteredData &&
          <View style={{ flexDirection: 'row', paddingHorizontal: verticalScale(20), paddingVertical: verticalScale(10) }}>
            <TouchableOpacity onPress={() => props.handleFilterTabs(1)} style={{ borderWidth: 1, marginBottom: 5, backgroundColor: props.filterTabs == 2 ? colors.commonWhiteColor : colors.secondaryThemeColor, borderRadius: verticalScale(20), width: DimensionsScale.width * 0.2, alignItems: 'center', justifyContent: 'center', paddingVertical: verticalScale(8), marginHorizontal: 10 }}>
              <Text style={{ fontFamily: fonts.light, color: props.filterTabs == 1 ? colors.commonWhiteColor : colors.secondaryThemeColor }}>Hats</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => props.handleFilterTabs(2)} style={{ borderWidth: 1, marginBottom: 5, backgroundColor: props.filterTabs == 2 ? colors.secondaryThemeColor : colors.commonWhiteColor, borderRadius: verticalScale(20), width: DimensionsScale.width * 0.2, alignItems: 'center', justifyContent: 'center', paddingVertical: verticalScale(8) }}>
              <Text style={{ fontFamily: fonts.light, color: props.filterTabs == 2 ? colors.commonWhiteColor : colors.secondaryThemeColor }}>People</Text>
            </TouchableOpacity>
          </View>}
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={{ height: DimensionsScale.height / 1.5 }} >

          {props?.filteredData ?
            <>
            {
                    console.log("🚀 ~ SearchingHats ~ props.filterData:", props.filterData)
            }
            {
                    console.log("🚀 ~ SearchingHats ~ props.peopleFilterData:", props.peopleFilterData)

            }
              <Image style={[styles.borderStyles, { marginVertical: verticalScale(0), marginHorizontal: verticalScale(20), }]} source={LINE_IMAGE} />
                {props?.filterTabs == 1 ?
              <View style={{ width: '100%',alignItems: props?.filterData?.length > 2 ? 'center' : 'flex-start' }}>
                  <FlatList
                    data={props.filterData}
                  //  style={{height:'100%'}}
                    // ListFooterComponent={() => {
                    //   return props.loading ? (
                    //     <View style={{ alignItems: 'center', justifyContent: 'center',height:verticalScale(200), width: DimensionsScale.width,backgroundColor:'red' }}>
                    //     <AnimatedLottieView
                    //       style={{ width: DimensionsScale.width, height: DimensionsScale.height,right:'3%' }}
                    //       source={IMAGE_GRID_LOADER}
                    //       autoPlay
                    //       loop
                    //     />
                    //   </View>
                    //   ) : null;
                    // }}
                    onEndReached={(e) => {props.handleLoadMore()}}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(_item, index) => `_key${index.toString()}`}
                    columnWrapperStyle={styles.filterFlatListContentStyle}
                    contentContainerStyle={{ paddingTop: verticalScale(15), alignSelf: props?.filterData?.length > 2 ? 'center' : 'flex-start' }}
                    numColumns={3}
                    ListEmptyComponent={() => {
                      return (
                        props.isLoading ? (
                          <View style={{ alignItems: 'center', paddingVertical: 10, justifyContent: 'center', width: DimensionsScale.width / 1 }}>
                            <ActivityIndicator size="large" color={colors.primaryRedColor} />
                          </View>
                        ) : <View style={{ width: DimensionsScale.width / 1, height: 300 }}>
                          <Text style={styles.nofilterData}>No data found</Text>
                        </View>
                      );
                    }}
                    renderItem={props.handlefilterData} /> 
              </View>
                    :
              <View style={{ width: '100%', alignItems: props?.peopleFilterData?.length > 2 ? 'center' : 'flex-start' }}>
                  <FlatList
                    data={props.peopleFilterData}
                    style={{height:'100%'}}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(_item, index) => `_key${index.toString()}`}
                    columnWrapperStyle={styles.filterFlatListContentStyle}
                    contentContainerStyle={{ paddingTop: verticalScale(15), alignSelf: props.peopleFilterData.length > 2 ? 'center' : 'flex-start' }}
                    numColumns={3}
                    onEndReached={() => props.handleLoadMore()}
                    ListEmptyComponent={() => {
                      return (
                        props.isLoading ? (
                          <View style={{ alignItems: 'center', paddingVertical: 10, justifyContent: 'center', width: DimensionsScale.width / 1 }}>
                            <ActivityIndicator size="large" color={colors.primaryRedColor} />
                          </View>
                        ) : <View style={{ width: DimensionsScale.width / 1, height: 300 }}>
                          <Text style={styles.nofilterData}>No data found</Text>
                        </View>
                      );
                    }}
                    renderItem={props.handlePeopleFilterData} />
                    </View>
                }
            </>
            :
            <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: verticalScale(30) }} showsVerticalScrollIndicator={false}>
              {props?.recentData?.length > 0 &&
                <>
                  <View style={[styles.contentTextContainer, { paddingVertical: 10 }]}>
                    <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(14), color: colors.blackCommonColor }}>Recent</Text>
                  </View>

                  <FlatList
                    data={props?.recentData}
                    ListEmptyComponent={() => {
                      return (
                        <View>
                          <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(15), textAlign: 'center', color: colors.blackCommonColor }}>No Recent data</Text>
                        </View>
                      )
                    }}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(_item, index) => `_key${index.toString()}`}
                    renderItem={props.handleRecentData}
                  />
                </>
              }
              <View style={[styles.contentTextContainer, { paddingVertical: 10 }]}>
                <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(14), color: colors.blackCommonColor }}>Popular</Text>
              </View>

              <FlatList
                data={props.popularList}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                //@ts-ignore
                renderItem={props.handlePopularList}
              />

            </ScrollView>
          }
</ScrollView>
      </View>
    </View>
  );
};

export default SearchingHats;
