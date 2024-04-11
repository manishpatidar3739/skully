import React from "react";
import { View, FlatList, ListRenderItem, Text, ScrollView, Platform, TouchableOpacity, Pressable, GestureResponderEvent } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./styles";
import { fonts } from "../../../../theme/Fonts";
import { SEARCH_ICON_HEADER, SEE_ALL_ARROW, CART_IMAGE, LINE_IMAGE } from "../../../../theme/constantImages";
import RNTextInput from "../../../../components/Input/RNTextInput";
import Header from "../../../../components/Header";
import strings from "../../../../components/locales";
import { Image } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

interface SearchViewInterface {
  handleCart: any;
  handleSeeAll: any;
  handleSearchBar: ((event: GestureResponderEvent) => void) | undefined;
  recentViewed: any;
  handleRecentViewed: ListRenderItem<any> | null | undefined;
  hatTypes: any;
  handleHatTypes: ListRenderItem<any> | null | undefined;
  suggestedForYou: any;
  handleSuggestedForYou: ListRenderItem<any> | null | undefined;
  recentViewedLabel: any;
  isLoading: any;
  cartItemCount: any;
  hatTypesLabel: any;
  suggestedForYouLabel: any;
}
const SearchView = (props: SearchViewInterface) => {
  const navigation: any = useNavigation();
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          leftImg={false}
          isLeftHeaderText={true}
          leftHeaderText={strings.searchLabel}
          noMiddleLabel={true}
          onPressRightImage={props.handleCart}
          RightImage={CART_IMAGE}
          leftHeaderContainer={{ flex: 1.5 }}
          MainHeadStyle={{ flex: 3 }}
          rightHeaderContainer={{ flex: 1.5,left: verticalScale(10) }}
          isCartCount={props?.cartItemCount > 0 ? props.cartItemCount : false}
        />
      </View>
      <View style={styles.secondContainer}>
        <View style={{ paddingHorizontal: verticalScale(20) }}>
          {props?.isLoading ? (<SkeletonPlaceholder borderRadius={4}>
            <View style={[styles.mainInputContainer, { marginTop: verticalScale(20), marginBottom: verticalScale(10), marginHorizontal: 5 }]} />
          </SkeletonPlaceholder>)
            : <TouchableOpacity style={{}} onPress={props.handleSearchBar}>
              <View pointerEvents='none'>
                <RNTextInput
                  mainContainerInput={styles.mainInputContainer}
                  editable={false}
                  rightImage={SEARCH_ICON_HEADER}
                  placeholder="Search by name"
                  keyboardType="default"
                  showRightImage={true}
                  style={{
                    width: '82%',
                    fontFamily: fonts.light
                  }}
                  notValidWithFormik={true}
                  rightIconStyle={styles.rightIconStylesInput}
                />
              </View>
            </TouchableOpacity>}
        </View>
        <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: verticalScale(30) }} showsVerticalScrollIndicator={false}>
          <View onStartShouldSetResponder={() => true} style={[styles.mainContainer, { marginTop: verticalScale(0) }]}>
            {props?.suggestedForYou?.length > 0 && <View style={styles.contentTextContainer}>
              <Text style={styles.contentTitleStyle}>{props?.suggestedForYouLabel}</Text>
              <TouchableOpacity onPress={() => props.handleSeeAll(props.suggestedForYou, props?.suggestedForYouLabel, 1)} style={styles.seeAllContainer}>
                <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
                <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
              </TouchableOpacity>
            </View>}
            {props?.isLoading ?
              <FlatList
                data={[{}, {}, {}]}
                numColumns={3}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                contentContainerStyle={styles.flatListContentStyle}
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
              <View style={{ alignItems: props?.suggestedForYou.length > 2 ? 'center' : 'flex-start', paddingHorizontal: Platform.OS === 'ios' ? verticalScale(0) : verticalScale(20) }}>
                <FlatList
                  data={props?.suggestedForYou?.slice(0, 6)}
                  extraData={props?.suggestedForYou}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(_item, index) => `_key${index.toString()}`}
                  renderItem={props.handleSuggestedForYou}
                  contentContainerStyle={{ paddingHorizontal: Platform.OS === 'ios' ? verticalScale(20) : 0 }}
                  numColumns={3}
                />
              </View>
            }
            {props.hatTypes?.length > 0 &&
              <>
                <Image style={styles.borderStyles} source={LINE_IMAGE} />
                <View style={styles.contentTextContainer}>
                  <Text style={styles.contentTitleStyle}>{props?.hatTypesLabel}</Text>
                </View>
              </>
            }
            {props?.isLoading ?
              <FlatList
                data={[{}, {}, {}, {}]}
                numColumns={2}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: verticalScale(20) }}
                renderItem={() => {
                  return (
                    <SkeletonPlaceholder borderRadius={4}>
                      <TouchableOpacity style={styles.lookinForNewMainContain}>
                        <View style={styles.hatImageLookingFor} />
                        <View style={styles.mainContainerLookingOffer} />
                      </TouchableOpacity>
                    </SkeletonPlaceholder>
                  )
                }}
              />
              :
              <FlatList
                data={props?.hatTypes}
                numColumns={2}
                showsHorizontalScrollIndicator={false}
                columnWrapperStyle={{ justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: verticalScale(20) }}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                renderItem={props.handleHatTypes}
              />}
            {props?.recentViewed?.length > 0 &&
              <>
                <Image style={styles.borderStyles} source={LINE_IMAGE} />
                <View style={styles.contentTextContainer}>
                  <Text style={styles.contentTitleStyle}>{props?.recentViewedLabel}</Text>
                  <TouchableOpacity onPress={() => props.handleSeeAll(props.recentViewed, props?.recentViewedLabel, 2)} style={styles.seeAllContainer}>
                    <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
                    <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
                  </TouchableOpacity>
                </View>
              </>
            }
            {props?.isLoading ?
              <FlatList
                data={[{}, {}]}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                contentContainerStyle={styles.flatListContentStyle}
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
                data={props.recentViewed}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                contentContainerStyle={styles.flatListContentStyle}
                renderItem={props.handleRecentViewed}
              />}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default SearchView;
