import React from "react";
import { View, ScrollView, TouchableOpacity, ListRenderItem, FlatList, GestureResponderEvent, Text, Platform, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./styles";
import { fonts } from "../../../../theme/Fonts";
import { SEARCH_ICON_HEADER, SEARCH_BACK_ICON, FILTER_ICON, LINE_IMAGE, SEE_ALL_ARROW, FILTER_CROSS_ICON } from "../../../../theme/constantImages";
import RNTextInput from "../../../../components/Input/RNTextInput";
import Header from "../../../../components/Header";
import strings from "../../../../components/locales";
import { Image } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import Button from "../../../../components/Button";
import { DimensionsScale } from "../../../../theme/Dimensions";

interface SearchingHatsInterface {
  handleSeeAll(recentData: any, arg1: string): void;
  handleSearchKey(e: string): void;
  handleRemoveFilterItem(item: any, index: number, val: any): void;
  handlePopularList(item: any, index: number): void;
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
  const navigation: any = useNavigation();
  return (
    <View style={[styles.mainContainer, { backgroundColor: colors.primaryThemeGradient }]}>
      <View style={{}}>
        <View style={{ paddingHorizontal: verticalScale(20), flexDirection: 'row', alignItems: 'center', paddingVertical: verticalScale(30) }}>
          <View style={{ flex: 5.2 }}>
            <RNTextInput
              mainContainerInput={[styles.mainInputContainer, { width: '100%' }]}
              editable={true}
              rightImage={SEARCH_ICON_HEADER}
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
              handleRightImage={props.handleSearchKey}
              notValidWithFormik={true}
              rightIconStyle={styles.rightIconStylesInput}
            />
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Button
                buttonText={strings.filterLabel}
                buttonType={'primary'}
                leftBtnImage={true}
                onPress={props.handleFilterModal}
                leftIconStyle={{ width: verticalScale(20), height: verticalScale(20), top: verticalScale(1) }}
                leftIconImage={FILTER_ICON}
                style={styles.filterButtonMain}
              />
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
          </View>

          <View style={{ flex: 0.8, alignItems: 'center', justifyContent: 'flex-start', paddingVertical: 40 }}>
            <TouchableOpacity onPress={props.handleBack}>
              <Image resizeMode="contain" style={{ width: verticalScale(18), height: verticalScale(18), bottom: verticalScale(15) }} source={SEARCH_BACK_ICON} />
            </TouchableOpacity>
          </View>
        </View>

      </View>
      <View style={{}}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={{ height: DimensionsScale.height / 1.5 }} >
        {/* <View style={{flexDirection:'row'}}>
        <TouchableOpacity style={{paddingHorizontal:20,paddingBottom:10}}>
          <Text style={{fontFamily:fonts.light}}>People</Text>
         </TouchableOpacity>
         <TouchableOpacity style={{paddingHorizontal:20,paddingBottom:10}}>
          <Text>Hats</Text>
         </TouchableOpacity>
        </View> */}
          <Image style={[styles.borderStyles, { marginVertical: verticalScale(0), marginHorizontal: verticalScale(20), }]} source={LINE_IMAGE} />
          {props?.filteredData ?
            <View style={{ width: '100%', alignItems: props.filterData.length > 2 ? 'center' : 'flex-start' }}>
              <FlatList
                data={props.filterData}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                columnWrapperStyle={styles.filterFlatListContentStyle}
                contentContainerStyle={{ paddingTop: verticalScale(15), alignSelf: props.filterData.length > 2 ? 'center' : 'flex-start' }}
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
                  )
                }}
                renderItem={props.handlefilterData}
              />
            </View>
            :
            <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: verticalScale(30) }} showsVerticalScrollIndicator={false}>
              {props?.recentData?.length > 0 &&
                <>
                  <View style={[styles.contentTextContainer, { paddingVertical: 10 }]}>
                    <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(14), color: colors.blackCommonColor }}>Recent</Text>
                    {/* <TouchableOpacity onPress={() => props.handleSeeAll(props?.recentData,'Recent')} style={styles.seeAllContainer}>
                  <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
                  <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
                </TouchableOpacity> */}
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
                {/* <TouchableOpacity onPress={() => props.handleSeeAll(props?.recentData,'Popular')} style={styles.seeAllContainer}>
                  <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
                  <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
                </TouchableOpacity> */}
              </View>

              <FlatList
                data={props.popularList}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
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
